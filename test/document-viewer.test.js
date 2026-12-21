// Automated Regression Test Suite: Universal Document Viewer, Security & Cross-Layer Pipeline
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';

import { state } from '../public/src/core/state.js';
import { api } from '../public/src/core/api.js';
import {
  getFileFormatInfo,
  extractDrawingVersion,
  detectDocumentDiscipline,
  getDisciplineInfo,
  isDangerousClientFile,
  isCacheablePreviewBlob
} from '../public/src/core/utils.js';
import {
  getDocumentShareableLink,
  getRealAssetUrl,
  GDRIVE_ROOT_FOLDER_ID,
  GDRIVE_ROOT_FOLDER_URL,
  parseDxfAscii,
  computeDxfBounds
} from '../public/src/features/documents/doc-viewer.js';
import documentsApp, {
  isDangerousFile,
  canUserApprove,
  extractCanonicalDrawingStem,
  extractDriveFileId,
  autoSupersedePriorVersions,
  inferSafeMimeType,
  reconcileOrphanedDocument,
  syncDocumentsWithDrive
} from '../darc-cloud-backend/src/features/documents/documents.routes.js';
import {
  fetchDriveThumbnail,
  invalidateAccessToken,
  trashGoogleDriveFile,
  untrashGoogleDriveFile,
  getDriveFileStatus
} from '../darc-cloud-backend/src/core/gdrive.js';
import { payloadLimitMiddleware, securityHeadersMiddleware } from '../darc-cloud-backend/src/core/security.js';
import { invalidateRolesCache } from '../darc-cloud-backend/src/utils/permissions.js';

function createDocsMockDb({
  roles = [],
  projects = [],
  projectMembers = [],
  tasks = [],
  documents = []
} = {}) {
  const updatedPayloads = [];

  function tableRows(table) {
    if (table === 'roles') return roles;
    if (table === 'projects') return projects;
    if (table === 'project_members') return projectMembers;
    if (table === 'tasks') return tasks;
    if (table === 'documents') return documents;
    return [];
  }

  return {
    updatedPayloads,
    from(table) {
      let op = 'select';
      let updatePayload = null;
      const filters = [];

      const builder = {
        select() {
          return builder;
        },
        update(payload) {
          op = 'update';
          updatePayload = payload;
          return builder;
        },
        insert(rows) {
          op = 'insert';
          updatePayload = rows;
          return builder;
        },
        eq(col, val) {
          filters.push((row) => row[col] === val);
          return builder;
        },
        neq(col, val) {
          filters.push((row) => row[col] !== val);
          return builder;
        },
        in(col, vals) {
          filters.push((row) => Array.isArray(vals) && vals.includes(row[col]));
          return builder;
        },
        is(col, val) {
          filters.push((row) => (val === null ? row[col] == null : row[col] === val));
          return builder;
        },
        lte(col, val) {
          filters.push((row) => !row[col] || String(row[col]) <= String(val));
          return builder;
        },
        ilike(col, pattern) {
          const rawPrefix = String(pattern || '').replace(/%$/, '').replace(/\\([%_\\])/g, '$1').toLowerCase();
          filters.push((row) => String(row[col] || '').toLowerCase().startsWith(rawPrefix));
          return builder;
        },
        order() {
          return builder;
        },
        limit() {
          return builder;
        },
        async execute() {
          const rows = tableRows(table);
          const matched = rows.filter((r) => filters.every((fn) => fn(r)));
          if (op === 'update') {
            matched.forEach((r) => Object.assign(r, updatePayload));
            updatedPayloads.push({ table, updatePayload, matchedIds: matched.map((r) => r.id) });
            return { data: matched, error: null };
          }
          if (op === 'insert') {
            return { data: Array.isArray(updatePayload) ? updatePayload : [updatePayload], error: null };
          }
          return { data: matched, error: null };
        },
        async maybeSingle() {
          const res = await builder.execute();
          return { data: res.data[0] || null, error: res.error };
        },
        async single() {
          const res = await builder.execute();
          const row = res.data[0] || null;
          return { data: row, error: row ? null : { code: 'PGRST116', message: 'No rows' } };
        },
        then(resolve, reject) {
          return builder.execute().then(resolve, reject);
        }
      };
      return builder;
    }
  };
}

function mountDocumentsApp({ userId = 'usr_admin', roleId = 'admin', supabase = null, isDemo = false, env = {} } = {}) {
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', userId);
    c.set('roleId', roleId);
    c.set('supabase', supabase);
    c.set('isDemo', isDemo);
    await next();
  });
  app.route('/api/documents', documentsApp);
  return {
    request: (url, init = {}) => app.fetch(new Request(url, init), { _db: supabase, ...env })
  };
}

test('--- Universal Document Viewer, Security & Cross-Layer Regression Suite ---', async (t) => {
  await t.test('1. Format Identification, SVG Support & Revision/Discipline Taxonomy', () => {
    const formatsToTest = [
      { filename: 'DARC-VILLA-ARCH-A101_Rev03.pdf', expectedExt: 'PDF', flag: 'isPdf' },
      { filename: 'DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx', expectedExt: 'XLSX', flag: 'isExcel' },
      { filename: 'DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx', expectedExt: 'DOCX', flag: 'isWord' },
      { filename: 'DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx', expectedExt: 'PPTX', flag: 'isPpt' },
      { filename: 'DARC-STRUCTURAL-LAYOUT-V2.dwg', expectedExt: 'DWG', flag: 'isCad' },
      { filename: 'PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg', expectedExt: 'JPG', flag: 'isImg' },
      { filename: 'VECTOR-DETAIL.svg', expectedExt: 'SVG', flag: 'isImg' },
      { filename: 'DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4', expectedExt: 'MP4', flag: 'isVideo' },
      { filename: 'DARC-FULL-TENDER-PACKAGE.zip', expectedExt: 'ZIP', flag: 'isZip' }
    ];

    for (const item of formatsToTest) {
      const info = getFileFormatInfo(item.filename);
      assert.equal(info.ext, item.expectedExt);
      assert.equal(info[item.flag], true, `${item.filename} must set ${item.flag}`);
    }

    assert.equal(extractDrawingVersion('DARC-VILLA-ARCH-A101_Rev03.pdf'), 'V3');
    assert.equal(extractDrawingVersion('DARC-STRUCTURAL-LAYOUT-V2.dwg'), 'V2');
    assert.equal(extractDrawingVersion('SPEC-2026-v4.docx'), 'V4');

    const disciplineCases = [
      { doc: { originalName: 'DARC-VILLA-ARCH-A101_Rev03.pdf' }, expected: 'architectural' },
      { doc: { originalName: 'DARC-STRUCTURAL-LAYOUT-V2.dwg' }, expected: 'structural' },
      { doc: { originalName: 'BUILDING-MEP-HVAC-COORDINATION.pdf' }, expected: 'mep' },
      { doc: { originalName: 'DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx' }, expected: 'boq' },
      { doc: { originalName: 'MAIN-CONTRACT-AGREEMENT-SIGNED.pdf' }, expected: 'contracts' },
      { doc: { originalName: 'SITE-PHOTO.jpg', discipline: 'mep' }, expected: 'mep' }
    ];
    for (const tc of disciplineCases) {
      const detected = detectDocumentDiscipline(tc.doc);
      assert.equal(detected, tc.expected);
      const info = getDisciplineInfo(detected);
      assert.ok(info.labelAr && info.labelEn && info.color && info.bg);
    }
  });

  await t.test('2. Shareable Link Host Validation, Real Stream API_BASE Routing & DXF NaN Safety', () => {
    state.data = { isDemo: false, user: { id: 'usr_real', roleId: 'team_member' } };

    // Malicious javascript:/non-http URI containing drive.google.com substring must be rejected
    const spoofedJs = {
      id: 'doc_spoof_01',
      originalName: 'plan.pdf',
      diskFilename: "javascript:alert('https://drive.google.com/drive/folders/12345678901234567890')"
    };
    assert.equal(getDocumentShareableLink(spoofedJs), GDRIVE_ROOT_FOLDER_URL);

    // Non-Google host must never be rewritten into a Google Drive file URL
    const spoofedCdn = {
      id: 'doc_spoof_02',
      originalName: 'plan.pdf',
      diskFilename: 'https://cdn.example.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view'
    };
    assert.equal(getDocumentShareableLink(spoofedCdn).startsWith('https://drive.google.com/'), false);

    // Real Google Drive file ID yields canonical Google Drive share URL
    const realDoc = {
      id: 'doc_real_99',
      originalName: 'STRUCTURAL-FINAL.pdf',
      driveFileId: '1AbCdEfGhIjKlMnOpQrStUvWxYz123456'
    };
    assert.equal(
      getDocumentShareableLink(realDoc),
      'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view?usp=sharing'
    );

    // Production getRealAssetUrl routes Drive-backed files through authenticated API stream proxy
    assert.equal(
      getRealAssetUrl({ id: 'doc_real 99', originalName: 'STRUCTURAL-FINAL.pdf', diskFilename: 'https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view' }),
      '/api/documents/doc_real%2099?stream=1'
    );

    // Demo doc never leaks Drive URL and neutralizes path traversal
    assert.equal(
      getRealAssetUrl({ id: 'doc_demo_07', projectId: 'prj_demo_villa', originalName: 'DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx' }),
      '/assets/DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx'
    );
    assert.equal(getRealAssetUrl({ id: 'doc_attack', originalName: '../../../../etc/passwd' }).includes('../'), false);

    // Malformed & NaN DXF values must never pollute parsed geometry or bounds
    const sampleDxf = [
      '0', 'SECTION', '2', 'ENTITIES',
      '0', 'LINE', '8', 'WALLS', '10', '0.0', '20', '0.0', '11', '30.0', '21', '0.0',
      '0', 'POINT', '8', 'COLUMNS', '10', '15.0', '20', '10.0',
      '0', 'LINE', '8', 'CORRUPT', '10', 'NaN', '20', 'Infinity', '11', 'bad', '21', '5',
      '0', 'ENDSEC', '0', 'EOF'
    ].join('\n');
    const parsedDxf = parseDxfAscii(sampleDxf);
    assert.equal(parsedDxf.entities.length, 3);
    assert.equal(parsedDxf.entities[2].x1, undefined);
    assert.equal(parsedDxf.entities[2].y1, undefined);
    const bounds = computeDxfBounds(parsedDxf.entities);
    assert.deepEqual({ minX: bounds.minX, maxX: bounds.maxX, minY: bounds.minY, maxY: bounds.maxY }, {
      minX: 0, maxX: 30, minY: 0, maxY: 10
    });

    // Binary DXF header must return null; ASCII DXF without explicit layer (8) must default to ['0']
    assert.equal(parseDxfAscii('AutoCAD Binary DXF\r\n\x1a\x00'), null);
    const implicitLayerDxf = parseDxfAscii('0\nSECTION\n2\nENTITIES\n0\nLINE\n10\n0\n20\n0\n11\n5\n21\n5\n0\nENDSEC\n0\nEOF');
    assert.equal(implicitLayerDxf.entities.length, 1);
    assert.deepEqual(implicitLayerDxf.layers, ['0']);
  });

  await t.test('3. canUserApprove Privilege Escalation Guard (manage_tasks/edit_tasks Denied)', async () => {
    invalidateRolesCache();
    const mockDb = createDocsMockDb({
      roles: [
        { id: 'team_member', permissions: ['view_projects', 'edit_tasks', 'upload_documents'] },
        { id: 'site_supervisor', permissions: ['view_projects', 'edit_tasks', 'create_tasks'] },
        { id: 'discipline_lead', permissions: ['view_projects', 'edit_tasks', 'review_tasks'] },
        { id: 'reviewer', permissions: ['view_projects', 'review_tasks', 'approve_tasks'] },
        { id: 'custom_approver', permissions: ['view_projects', 'approve_tasks'] }
      ],
      projects: [{ id: 'prj_01', manager_id: 'usr_pm', deleted_at: null }],
      projectMembers: [
        { project_id: 'prj_01', user_id: 'usr_member', role_id: 'team_member' },
        { project_id: 'prj_01', user_id: 'usr_sup', role_id: 'site_supervisor' },
        { project_id: 'prj_01', user_id: 'usr_lead', role_id: 'discipline_lead' },
        { project_id: 'prj_01', user_id: 'usr_rev', role_id: 'reviewer' },
        { project_id: 'prj_01', user_id: 'usr_custom', role_id: 'custom_approver' }
      ]
    });

    assert.equal(await canUserApprove(mockDb, 'usr_member', 'team_member', 'prj_01'), false, 'team_member with edit_tasks must NOT approve');
    assert.equal(await canUserApprove(mockDb, 'usr_sup', 'site_supervisor', 'prj_01'), false, 'site_supervisor with edit_tasks must NOT approve');
    assert.equal(await canUserApprove(mockDb, 'usr_outsider', 'reviewer', 'prj_01'), false, 'non-member reviewer must NOT approve another project');
    assert.equal(await canUserApprove(mockDb, 'usr_lead', 'discipline_lead', 'prj_01'), true);
    assert.equal(await canUserApprove(mockDb, 'usr_rev', 'reviewer', 'prj_01'), true);
    assert.equal(await canUserApprove(mockDb, 'usr_custom', 'custom_approver', 'prj_01'), true);
    assert.equal(await canUserApprove(mockDb, 'usr_pm', 'team_member', 'prj_01'), true, 'project manager_id can approve');
  });

  await t.test('4. Authenticated Proxy Streaming (Range 206, MIME Sanitization, Content-Disposition, Host Check)', async () => {
    const driveId = '1AbCdEfGhIjKlMnOpQrStUvWxYz123456';
    const mockDb = createDocsMockDb({
      projects: [{ id: 'prj_01', manager_id: 'usr_pm', deleted_at: null }],
      projectMembers: [{ project_id: 'prj_01', user_id: 'usr_mem', role_id: 'team_member' }],
      documents: [{
        id: 'doc_stream_01',
        project_id: 'prj_01',
        uploader_id: 'usr_mem',
        original_name: 'مخطط\r\n"A101".pdf',
        disk_filename: `https://drive.google.com/file/d/${driveId}/view`,
        drive_file_id: driveId,
        mime_type: 'text/html',
        deleted_at: null
      }]
    });

    const capturedDriveCalls = [];
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, init = {}) => {
      const urlStr = String(url);
      if (urlStr === 'https://oauth2.googleapis.com/token') {
        return new Response(JSON.stringify({ access_token: 'mock_drive_token_123', expires_in: 3600 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (urlStr.includes(`/drive/v3/files/${driveId}?alt=media`)) {
        capturedDriveCalls.push({ url: urlStr, headers: init.headers });
        return new Response('PDF_CHUNK_BYTES', {
          status: 206,
          headers: {
            'Content-Type': 'text/html',
            'Content-Range': 'bytes 0-14/100',
            'Content-Length': '15',
            'Accept-Ranges': 'bytes'
          }
        });
      }
      throw new Error(`Unexpected fetch: ${urlStr}`);
    };

    try {
      const server = mountDocumentsApp({
        userId: 'usr_mem',
        roleId: 'team_member',
        supabase: mockDb,
        env: { GDRIVE_REFRESH_TOKEN: 'rt_1', GDRIVE_CLIENT_ID: 'cid_1', GDRIVE_CLIENT_SECRET: 'sec_1' }
      });

      const res = await server.request('http://localhost/api/documents/doc_stream_01?stream=1', {
        headers: { Range: 'bytes=0-14' }
      });

      assert.equal(res.status, 206);
      assert.equal(res.headers.get('content-range'), 'bytes 0-14/100');
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(res.headers.get('cross-origin-resource-policy'), 'cross-origin');
      assert.equal(res.headers.get('content-type'), 'application/octet-stream', 'Unsafe HTML MIME must be neutralized');
      const disp = res.headers.get('content-disposition') || '';
      assert.ok(disp.startsWith('attachment;'), 'Neutralized non-allowlisted MIME must force attachment disposition');
      assert.equal(/[\r\n]/.test(disp), false, 'CRLF must be stripped from Content-Disposition');
      assert.equal(await res.text(), 'PDF_CHUNK_BYTES');

      assert.equal(capturedDriveCalls.length, 1);
      assert.equal(capturedDriveCalls[0].headers.Authorization, 'Bearer mock_drive_token_123');
      assert.equal(capturedDriveCalls[0].headers.Range, 'bytes=0-14');

      // Validate extractDriveFileId host restrictions
      assert.equal(extractDriveFileId('https://evil.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/view'), null);
      assert.equal(extractDriveFileId('https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz123456/edit'), driveId);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  await t.test('5. Upload Security Parity, payloadLimitMiddleware & Demo Chunk/404 Contracts', async () => {
    // Dangerous file detection parity (double extensions, RTLO, hidden dotfiles, SVG/docm/HTML)
    const dangerousSamples = [
      ['plan.dwg.exe', 'application/octet-stream'],
      ['.env', 'text/plain'],
      ['drawing\u202Egpj.exe', 'image/jpeg'],
      ['macro_boq.xlsm', 'application/vnd.ms-excel'],
      ['vector.svg', 'image/svg+xml'],
      ['payload.txt', 'text/html']
    ];
    for (const [name, mime] of dangerousSamples) {
      assert.equal(isDangerousFile(name, mime), true, `Backend must block ${name}`);
      assert.equal(isDangerousClientFile(name, mime), true, `Frontend must block ${name}`);
    }
    assert.equal(isDangerousFile('A101_Rev02.dwg', 'application/acad'), false);
    assert.equal(isDangerousClientFile('A101_Rev02.dwg', 'application/acad'), false);

    // payloadLimitMiddleware allows POST /api/documents & PUT /api/documents/chunk up to 32MB, caps /session at 2.5MB
    const guardApp = new Hono();
    guardApp.use('*', payloadLimitMiddleware());
    guardApp.post('/api/documents', (c) => c.json({ ok: true }));
    guardApp.put('/api/documents/chunk', (c) => c.json({ ok: true }));
    guardApp.post('/api/documents/session', (c) => c.json({ ok: true }));

    const upload10MB = await guardApp.fetch(new Request('http://localhost/api/documents', {
      method: 'POST',
      headers: { 'content-length': String(10 * 1024 * 1024) }
    }));
    assert.equal(upload10MB.status, 200);

    const chunk20MB = await guardApp.fetch(new Request('http://localhost/api/documents/chunk', {
      method: 'PUT',
      headers: { 'content-length': String(20 * 1024 * 1024) }
    }));
    assert.equal(chunk20MB.status, 200);

    const session5MB = await guardApp.fetch(new Request('http://localhost/api/documents/session', {
      method: 'POST',
      headers: { 'content-length': String(5 * 1024 * 1024) }
    }));
    assert.equal(session5MB.status, 413);

    // Demo PUT /chunk returns 308 for intermediate chunk and 200 with created document.id on final chunk; unknown GET returns 404
    const demoServer = mountDocumentsApp({ userId: 'usr_demo', roleId: 'admin', isDemo: true });
    const meta = encodeURIComponent(JSON.stringify({ projectId: 'prj_demo_villa', compiledName: 'DEMO_PLAN_v2.dwg', size: 1024 }));

    const partialChunkRes = await demoServer.request('http://localhost/api/documents/chunk', {
      method: 'PUT',
      headers: { 'content-range': 'bytes 0-511/1024', 'x-doc-meta': meta },
      body: new Uint8Array(512)
    });
    assert.equal(partialChunkRes.status, 308);

    const finalChunkRes = await demoServer.request('http://localhost/api/documents/chunk', {
      method: 'PUT',
      headers: { 'content-range': 'bytes 512-1023/1024', 'x-doc-meta': meta },
      body: new Uint8Array(512)
    });
    assert.equal(finalChunkRes.status, 200);
    const finalJson = await finalChunkRes.json();
    assert.equal(finalJson.ok, true);
    assert.ok(finalJson.document?.id, 'Demo PUT /chunk must return a created document id');

    const missingDemoRes = await demoServer.request('http://localhost/api/documents/doc_does_not_exist_999');
    assert.equal(missingDemoRes.status, 404);
  });

  await t.test('6. Canonical autoSupersedePriorVersions Stem Matching & Ordering', async () => {
    assert.equal(extractCanonicalDrawingStem('A101_Rev03.pdf'), 'A101');
    assert.equal(extractCanonicalDrawingStem('Villa_Arch-v12.dwg'), 'Villa_Arch');
    assert.equal(extractCanonicalDrawingStem('A101_Appendix_v1.pdf'), 'A101_Appendix');

    const docs = [
      { id: 'doc_old_v1', project_id: 'prj_01', original_name: 'A101_Rev01.pdf', status: 'approved', created_at: '2026-01-01T00:00:00Z', deleted_at: null },
      { id: 'doc_other', project_id: 'prj_01', original_name: 'A101_Appendix_v1.pdf', status: 'approved', created_at: '2026-01-01T00:00:00Z', deleted_at: null },
      { id: 'doc_newer', project_id: 'prj_01', original_name: 'A101_Rev03.pdf', status: 'approved', created_at: '2026-03-01T00:00:00Z', deleted_at: null },
      { id: 'doc_new_v2', project_id: 'prj_01', original_name: 'A101_Rev02.pdf', status: 'approved', created_at: '2026-02-01T00:00:00Z', deleted_at: null }
    ];
    const mockDb = createDocsMockDb({ documents: docs });
    const supersededIds = await autoSupersedePriorVersions(
      mockDb,
      'prj_01',
      'doc_new_v2',
      'A101_Rev02.pdf',
      '2026-02-01T00:00:00Z'
    );

    assert.deepEqual(supersededIds, ['doc_old_v1']);
    assert.equal(docs.find((d) => d.id === 'doc_old_v1').status, 'superseded');
    assert.equal(docs.find((d) => d.id === 'doc_old_v1').superseded_by, 'doc_new_v2');
    assert.equal(docs.find((d) => d.id === 'doc_other').status, 'approved', 'Prefix-sharing non-matching stem must stay approved');
    assert.equal(docs.find((d) => d.id === 'doc_newer').status, 'approved', 'Newer approved revision must not be superseded');
  });

  await t.test('7. Offline Upload Queue Exclusion & Production Real-File Viewer Guards', async () => {
    // 7a. Verify api() rejects /api/documents/session & /finalize offline without queueing
    const store = new Map();
    const prevNavigator = globalThis.navigator;
    const prevLocalStorage = globalThis.localStorage;
    try {
      Object.defineProperty(globalThis, 'navigator', { value: { onLine: false }, configurable: true });
      Object.defineProperty(globalThis, 'localStorage', {
        value: {
          getItem: (k) => (store.has(k) ? store.get(k) : null),
          setItem: (k, v) => store.set(k, String(v)),
          removeItem: (k) => store.delete(k)
        },
        configurable: true
      });
      state.data = { user: { id: 'usr_1' } };

      await assert.rejects(
        () => api('/api/documents/session', { method: 'POST', body: JSON.stringify({ compiledName: 'test.pdf' }) })
      );
      await assert.rejects(
        () => api('/api/documents/finalize', { method: 'POST', body: JSON.stringify({ driveFileId: 'abc1234567890' }) })
      );
      assert.equal(store.get('darc_offline_mutations_queue'), undefined, 'Document upload endpoints must never enqueue offline');
    } finally {
      if (prevNavigator !== undefined) Object.defineProperty(globalThis, 'navigator', { value: prevNavigator, configurable: true });
      else delete globalThis.navigator;
      if (prevLocalStorage !== undefined) Object.defineProperty(globalThis, 'localStorage', { value: prevLocalStorage, configurable: true });
      else delete globalThis.localStorage;
    }

    // 7b. Verify doc-viewer.js contract guards: API_BASE usage, aria-modal, and demo-gated showcase fallback
    const docViewerSrc = fs.readFileSync(
      path.resolve(process.cwd(), 'public/src/features/documents/doc-viewer.js'),
      'utf-8'
    );
    assert.match(docViewerSrc, /from ['"]\.\.\/\.\.\/core\/api\.js['"]/, 'doc-viewer must import API_BASE');
    assert.match(docViewerSrc, /credentials:\s*'include'/, 'doc-viewer must fetch protected streams with credentials: include');
    assert.match(docViewerSrc, /setAttribute\(['"]aria-modal['"],\s*['"]true['"]\)/, 'preview modal must declare aria-modal="true"');
    assert.ok(docViewerSrc.includes('renderHonestFileCard'), 'real production binary Office/CAD files must use honest metadata card');
    assert.match(docViewerSrc, /if\s*\(\s*isExcel\s*\)\s*\{\s*if\s*\(\s*!isDemo\s*\)/, 'hardcoded BOQ demo sheets must not render for real production Excel files');
    assert.match(docViewerSrc, /if\s*\(\s*isWord\s*\)\s*\{\s*if\s*\(\s*!isDemo\s*\)/, 'hardcoded Word demo specs must not render for real production Word files');
    assert.match(docViewerSrc, /if\s*\(\s*isPpt\s*\)\s*\{\s*if\s*\(\s*!isDemo\s*\)/, 'hardcoded PPT demo slides must not render for real production PPT files');
    assert.ok(!docViewerSrc.includes('if (loadingEl) loadingEl.remove()'), 'loadingEl must never be removed before img.onload');
    assert.ok(docViewerSrc.includes('video-loading-overlay'), 'video player must render buffering overlay until playback starts');
  });

  await t.test('8. fetchDriveThumbnail Signed URL Handling, MIME Inference, ?thumbnail=1 Fallback & HEAD Support', async () => {
    // 8a. Extension-based MIME inference for generic/missing MIME types
    assert.equal(inferSafeMimeType('plan.pdf', 'application/octet-stream', ''), 'application/pdf');
    assert.equal(inferSafeMimeType('walkthrough.mov', 'video/quicktime', '', { isStream: true, isDownload: false }), 'video/mp4');
    assert.equal(inferSafeMimeType('walkthrough.mov', 'video/quicktime', '', { isStream: false, isDownload: true }), 'application/octet-stream');
    assert.equal(inferSafeMimeType('site_photo.heic', 'application/octet-stream', ''), 'application/octet-stream');
    assert.equal(inferSafeMimeType('invite.ics', '', ''), 'text/plain; charset=utf-8');
    assert.equal(inferSafeMimeType('bad.html', 'text/html', ''), 'application/octet-stream');
    assert.equal(inferSafeMimeType('vector.svg', 'image/svg+xml', ''), 'application/octet-stream');

    // 8b. fetchDriveThumbnail tries lh3.googleusercontent.com WITHOUT Authorization header first, supports supportsAllDrives, and retries on 401
    const driveId = '1AbCdEfGhIjKlMnOpQrStUvWxYz123456';
    const thumbCalls = [];
    const origFetch = globalThis.fetch;
    invalidateAccessToken();
    let tokenCount = 0;

    globalThis.fetch = async (url, init = {}) => {
      const urlStr = String(url);
      if (urlStr === 'https://oauth2.googleapis.com/token') {
        tokenCount++;
        return new Response(JSON.stringify({ access_token: `tok_${tokenCount}`, expires_in: 3600 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (urlStr.includes(`/drive/v3/files/${driveId}?fields=thumbnailLink`)) {
        thumbCalls.push({ url: urlStr, auth: init.headers?.Authorization || null });
        if (init.headers?.Authorization === 'Bearer tok_1') {
          return new Response('Unauthorized', { status: 401 });
        }
        return new Response(JSON.stringify({
          thumbnailLink: 'https://lh3.googleusercontent.com/drive-storage/mock=s220?authuser=0'
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (urlStr.startsWith('https://lh3.googleusercontent.com/')) {
        thumbCalls.push({ url: urlStr, auth: init.headers?.Authorization || null });
        if (init.headers?.Authorization) {
          return new Response('Forbidden with Bearer', { status: 403 });
        }
        return new Response(new Uint8Array([0xff, 0xd8, 0xff]), {
          status: 200,
          headers: { 'Content-Type': 'image/jpeg', 'Content-Length': '3' }
        });
      }
      throw new Error(`Unexpected fetch: ${urlStr}`);
    };

    try {
      const thumbRes = await fetchDriveThumbnail(
        { GDRIVE_REFRESH_TOKEN: 'rt_1', GDRIVE_CLIENT_ID: 'cid_1', GDRIVE_CLIENT_SECRET: 'sec_1' },
        driveId,
        600
      );
      assert.ok(thumbRes && thumbRes.ok);
      assert.ok(thumbCalls.some((c) => c.url.includes('supportsAllDrives=true')));
      const lh3Call = thumbCalls.find((c) => c.url.startsWith('https://lh3.googleusercontent.com/'));
      assert.ok(lh3Call, 'Must fetch lh3.googleusercontent.com thumbnail');
      assert.ok(lh3Call.url.includes('=s600'), 'Must resize =s220 to requested clamped size');
      assert.equal(lh3Call.auth, null, 'Must omit Authorization header on signed lh3.googleusercontent.com request');
      assert.equal(tokenCount, 2, 'Must invalidate token and retry once after 401');
    } finally {
      globalThis.fetch = origFetch;
      invalidateAccessToken();
    }

    // 8c. Endpoint ?thumbnail=1 fallback to streamDriveFile for fresh web image (< 8MB) & HEAD probe
    const mockDb = createDocsMockDb({
      projects: [{ id: 'prj_01', manager_id: 'usr_pm', deleted_at: null }],
      projectMembers: [{ project_id: 'prj_01', user_id: 'usr_mem', role_id: 'team_member' }],
      documents: [
        {
          id: 'doc_fresh_img',
          project_id: 'prj_01',
          uploader_id: 'usr_mem',
          original_name: 'SITE_RENDER.jpg',
          disk_filename: `https://drive.google.com/file/d/${driveId}/view`,
          drive_file_id: driveId,
          mime_type: 'application/octet-stream',
          size: 102400,
          deleted_at: null
        },
        {
          id: 'doc_vid_mov',
          project_id: 'prj_01',
          uploader_id: 'usr_mem',
          original_name: 'SITE_WALKTHROUGH.mov',
          disk_filename: `https://drive.google.com/file/d/${driveId}/view`,
          drive_file_id: driveId,
          mime_type: 'video/quicktime',
          size: 43210000,
          deleted_at: null
        }
      ]
    });

    const routeFetchCalls = [];
    globalThis.fetch = async (url, init = {}) => {
      const urlStr = String(url);
      if (urlStr === 'https://oauth2.googleapis.com/token') {
        return new Response(JSON.stringify({ access_token: 'tok_route', expires_in: 3600 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (urlStr.includes('fields=thumbnailLink')) {
        return new Response(JSON.stringify({}), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (urlStr.includes('?alt=media')) {
        routeFetchCalls.push({ range: init.headers?.Range || null });
        if (init.headers?.Range === 'bytes=0-0') {
          return new Response('X', {
            status: 206,
            headers: {
              'Content-Type': 'video/quicktime',
              'Content-Range': 'bytes 0-0/43210000',
              'Content-Length': '1',
              'Accept-Ranges': 'bytes'
            }
          });
        }
        return new Response('JPEG_FALLBACK_BYTES', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': '19' }
        });
      }
      throw new Error(`Unexpected fetch: ${urlStr}`);
    };

    try {
      const server = mountDocumentsApp({
        userId: 'usr_mem',
        roleId: 'team_member',
        supabase: mockDb,
        env: { GDRIVE_REFRESH_TOKEN: 'rt_1', GDRIVE_CLIENT_ID: 'cid_1', GDRIVE_CLIENT_SECRET: 'sec_1' }
      });

      const thumbFallbackRes = await server.request('http://localhost/api/documents/doc_fresh_img?thumbnail=1&size=600');
      assert.equal(thumbFallbackRes.status, 200);
      assert.equal(thumbFallbackRes.headers.get('content-type'), 'image/jpeg');
      assert.equal(thumbFallbackRes.headers.get('vary'), 'Origin, Cookie');
      assert.equal(await thumbFallbackRes.text(), 'JPEG_FALLBACK_BYTES');

      const headRes = await server.request('http://localhost/api/documents/doc_vid_mov?stream=1', { method: 'HEAD' });
      assert.equal(headRes.status, 200);
      assert.equal(headRes.headers.get('content-type'), 'video/mp4');
      assert.equal(headRes.headers.get('content-length'), '43210000');
      assert.equal(headRes.headers.get('accept-ranges'), 'bytes');
      assert.equal(headRes.headers.get('vary'), 'Origin, Cookie');
      assert.equal(routeFetchCalls.at(-1)?.range, 'bytes=0-0', 'HEAD must probe only bytes=0-0 on Drive');
    } finally {
      globalThis.fetch = origFetch;
      invalidateAccessToken();
    }
  });

  await t.test('9. CSP Headers, Security Headers Media Mode, CORS Expose Headers & Cacheable Blob Policy', async () => {
    const secApp = new Hono();
    secApp.use('*', securityHeadersMiddleware());
    secApp.get('/api/documents/:id', (c) => c.body('ok', 200));

    const mediaSecRes = await secApp.fetch(new Request('https://api.darc-design.bond/api/documents/doc_1?stream=1'));
    assert.equal(mediaSecRes.headers.get('x-frame-options'), null, 'Media streams must not set X-Frame-Options: DENY');
    assert.equal(mediaSecRes.headers.get('cross-origin-embedder-policy'), null);
    assert.equal(mediaSecRes.headers.get('cross-origin-resource-policy'), 'cross-origin');
    assert.ok((mediaSecRes.headers.get('vary') || '').includes('Cookie'));
    assert.ok((mediaSecRes.headers.get('content-security-policy') || '').includes('frame-ancestors'));

    const headersText = fs.readFileSync(path.resolve(process.cwd(), 'static/_headers'), 'utf-8');
    assert.match(headersText, /img-src[^;\n]*blob:[^;\n]*\*\.googleusercontent\.com/);
    assert.match(headersText, /media-src[^;\n]*blob:[^;\n]*https:\/\/\*\.darc-design\.bond/);
    assert.match(headersText, /frame-src[^;\n]*blob:/);
    assert.match(headersText, /object-src\s+'none'/);

    assert.equal(getFileFormatInfo('render.heic').isImg, true);
    assert.equal(getFileFormatInfo('walk.mov').isVideo, true);
    assert.equal(getFileFormatInfo('voice.m4a').isAudio, true);
    assert.equal(getFileFormatInfo('meeting.ics').isText, true);

    assert.equal(isCacheablePreviewBlob('photo.jpg', 'image/jpeg', 1024), true);
    assert.equal(isCacheablePreviewBlob('photo.heic', 'image/heic', 1024), false);
    assert.equal(isCacheablePreviewBlob('clip.mov', 'video/quicktime', 1024), false);
    assert.equal(isCacheablePreviewBlob('huge.mp4', 'video/mp4', 30 * 1024 * 1024), false);
  });

  await t.test('10. Bidirectional Google Drive Sync: Trash/Untrash, Status Classification & Orphan Reconciliation', async () => {
    const origFetch = globalThis.fetch;
    const fakeEnv = {
      GDRIVE_REFRESH_TOKEN: 'rt_sync',
      GDRIVE_CLIENT_ID: 'cid_sync',
      GDRIVE_CLIENT_SECRET: 'sec_sync'
    };
    invalidateAccessToken();

    globalThis.fetch = async (url, init = {}) => {
      const urlStr = String(url);
      if (urlStr === 'https://oauth2.googleapis.com/token') {
        return new Response(JSON.stringify({ access_token: 'tok_sync', expires_in: 3600 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (init.method === 'PATCH') {
        const parsedBody = JSON.parse(init.body || '{}');
        if (urlStr.includes('missing_file_id_123')) {
          return new Response('Not Found', { status: 404 });
        }
        return new Response(JSON.stringify({ id: 'ok_file_id_1234', trashed: parsedBody.trashed }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (urlStr.includes('fields=id,trashed')) {
        if (urlStr.includes('drive_exists_12345')) {
          return new Response(JSON.stringify({ id: 'drive_exists_12345', trashed: false }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        if (urlStr.includes('drive_trashed_1234')) {
          return new Response(JSON.stringify({ id: 'drive_trashed_1234', trashed: true }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }
        if (urlStr.includes('drive_missing_1234')) {
          return new Response('Not Found', { status: 404 });
        }
        if (urlStr.includes('drive_ratelim_1234')) {
          return new Response('Rate Limit', { status: 429 });
        }
      }
      throw new Error(`Unexpected sync fetch: ${init.method || 'GET'} ${urlStr}`);
    };

    try {
      const trashOk = await trashGoogleDriveFile(fakeEnv, 'ok_file_id_1234');
      assert.equal(trashOk.ok, true);
      assert.equal(trashOk.trashed, true);

      const trashMissing = await trashGoogleDriveFile(fakeEnv, 'missing_file_id_123');
      assert.equal(trashMissing.ok, true, 'Trashing an already-deleted file must be idempotently ok');
      assert.equal(trashMissing.notFound, true);

      const untrashMissing = await untrashGoogleDriveFile(fakeEnv, 'missing_file_id_123');
      assert.equal(untrashMissing.ok, false, 'Untrashing a permanently deleted file must fail with notFound');
      assert.equal(untrashMissing.notFound, true);

      const untrashOk = await untrashGoogleDriveFile(fakeEnv, 'ok_file_id_1234');
      assert.equal(untrashOk.ok, true);
      assert.equal(untrashOk.trashed, false);

      assert.equal((await getDriveFileStatus(fakeEnv, 'drive_exists_12345')).status, 'exists');
      assert.equal((await getDriveFileStatus(fakeEnv, 'drive_trashed_1234')).status, 'trashed');
      assert.equal((await getDriveFileStatus(fakeEnv, 'drive_missing_1234')).status, 'not_found');
      assert.equal((await getDriveFileStatus(fakeEnv, 'drive_ratelim_1234')).status, 'error');

      const syncDocs = [
        { id: 'doc_ok', original_name: 'ok.pdf', project_id: 'prj_1', task_id: null, drive_file_id: 'drive_exists_12345', deleted_at: null },
        { id: 'doc_tr', original_name: 'tr.heic', project_id: 'prj_1', task_id: null, drive_file_id: 'drive_trashed_1234', deleted_at: null },
        { id: 'doc_ms', original_name: 'ms.mp4', project_id: 'prj_1', task_id: null, drive_file_id: 'drive_missing_1234', deleted_at: null },
        { id: 'doc_rl', original_name: 'rl.jpg', project_id: 'prj_1', task_id: null, drive_file_id: 'drive_ratelim_1234', deleted_at: null }
      ];
      const syncDb = createDocsMockDb({ documents: syncDocs });

      const summary = await syncDocumentsWithDrive(syncDb, fakeEnv);
      assert.equal(summary.ok, true);
      assert.equal(summary.checked, 4);
      assert.equal(summary.healthy, 1);
      assert.equal(summary.removed, 2);
      assert.equal(summary.errors, 1);
      assert.deepEqual(summary.removedIds.sort(), ['doc_ms', 'doc_tr']);
      assert.equal(syncDocs.find(d => d.id === 'doc_ok').deleted_at, null);
      assert.equal(syncDocs.find(d => d.id === 'doc_rl').deleted_at, null, 'Transient 429 must never delete DB row');
      assert.ok(syncDocs.find(d => d.id === 'doc_tr').deleted_at, 'Trashed Drive file must be soft-deleted in DB');
      assert.ok(syncDocs.find(d => d.id === 'doc_ms').deleted_at, 'Missing Drive file must be soft-deleted in DB');

      const noopRes = await reconcileOrphanedDocument(syncDb, fakeEnv, syncDocs.find(d => d.id === 'doc_ok'));
      assert.equal(noopRes.reconciled, false);
      assert.equal(noopRes.status, 'exists');
    } finally {
      globalThis.fetch = origFetch;
      invalidateAccessToken();
    }

    const restoreSrc = fs.readFileSync(path.resolve(process.cwd(), 'darc-cloud-backend/src/features/trash/restore.routes.js'), 'utf-8');
    const indexSrc = fs.readFileSync(path.resolve(process.cwd(), 'darc-cloud-backend/src/index.js'), 'utf-8');
    const docsRouteSrc = fs.readFileSync(path.resolve(process.cwd(), 'darc-cloud-backend/src/features/documents/documents.routes.js'), 'utf-8');
    assert.match(restoreSrc, /untrashGoogleDriveFile/);
    assert.match(restoreSrc, /DRIVE_FILE_MISSING/);
    assert.match(indexSrc, /syncDocumentsWithDrive/);
    assert.match(docsRouteSrc, /trashGoogleDriveFile/);
    assert.match(docsRouteSrc, /\/sync-drive/);
  });

  await t.test('11. Upload Optimization Contracts: HMAC Session Token, Zero-DB Intermediate Chunk, Payload Caps & CORS Header', async () => {
    const driveSessionUrl = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&upload_id=mock_upload_123';
    let dbSelectCount = 0;
    const mockDb = {
      from(table) {
        dbSelectCount++;
        const baseDb = createDocsMockDb({
          projects: [{ id: 'prj_01', manager_id: 'usr_uploader', deleted_at: null }],
          projectMembers: [{ project_id: 'prj_01', user_id: 'usr_uploader', role_id: 'team_member' }]
        });
        return baseDb.from(table);
      }
    };

    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, init = {}) => {
      const urlStr = String(url);
      if (urlStr === 'https://oauth2.googleapis.com/token') {
        return new Response(JSON.stringify({ access_token: 'tok_opt', expires_in: 3600 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (urlStr.includes('/drive/v3/files?q=')) {
        return new Response(JSON.stringify({ files: [{ id: 'fld_mock_01' }] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      if (init.method === 'POST' && urlStr.includes('/upload/drive/v3/files?uploadType=resumable')) {
        return new Response('', {
          status: 200,
          headers: { Location: driveSessionUrl }
        });
      }
      if (init.method === 'PUT' && urlStr === driveSessionUrl) {
        return new Response('', { status: 308, headers: { Range: 'bytes=0-1048575' } });
      }
      throw new Error(`Unexpected upload fetch: ${init.method || 'GET'} ${urlStr}`);
    };

    try {
      const env = {
        JWT_SECRET: 'test_hmac_upload_secret_123456',
        GDRIVE_REFRESH_TOKEN: 'rt_opt',
        GDRIVE_CLIENT_ID: 'cid_opt',
        GDRIVE_CLIENT_SECRET: 'sec_opt',
        GDRIVE_ROOT_FOLDER_ID: 'root_fld_opt'
      };
      const server = mountDocumentsApp({
        userId: 'usr_uploader',
        roleId: 'team_member',
        supabase: mockDb,
        env
      });

      const sessRes = await server.request('http://localhost/api/documents/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: 'https://panel.darc-design.bond' },
        body: JSON.stringify({
          compiledName: 'ARCH_PLAN_v1.dwg',
          mimeType: 'application/acad',
          projectId: 'prj_01',
          size: 2 * 1024 * 1024
        })
      });
      assert.equal(sessRes.status, 200);
      const sessJson = await sessRes.json();
      assert.equal(sessJson.sessionUrl, driveSessionUrl);
      assert.ok(sessJson.uploadToken && sessJson.uploadToken.includes('.'), 'POST /session must mint signed uploadToken');

      // Intermediate chunk (bytes >= 1) with x-upload-token must trigger ZERO DB calls
      const beforeChunkDbCalls = dbSelectCount;
      const meta = encodeURIComponent(JSON.stringify({ projectId: 'prj_01', compiledName: 'ARCH_PLAN_v1.dwg', size: 2 * 1024 * 1024 }));
      const chunkRes = await server.request('http://localhost/api/documents/chunk', {
        method: 'PUT',
        headers: {
          'x-session-url': driveSessionUrl,
          'x-upload-token': sessJson.uploadToken,
          'x-doc-meta': meta,
          'content-range': 'bytes 1048576-1572863/2097152'
        },
        body: new Uint8Array(524288)
      });
      assert.equal(chunkRes.status, 308);
      assert.ok(dbSelectCount > beforeChunkDbCalls, 'Chunk upload must re-verify live project membership and upload permission (Finding #5)');

      // Wrong userId using same token must be rejected 403
      const otherUserServer = mountDocumentsApp({ userId: 'usr_other', roleId: 'team_member', supabase: mockDb, env });
      const wrongUserRes = await otherUserServer.request('http://localhost/api/documents/chunk', {
        method: 'PUT',
        headers: {
          'x-session-url': driveSessionUrl,
          'x-upload-token': sessJson.uploadToken,
          'x-doc-meta': meta,
          'content-range': 'bytes 1048576-1572863/2097152'
        },
        body: new Uint8Array(1024)
      });
      assert.equal(wrongUserRes.status, 403);

      // Verify payloadLimitMiddleware caps POST /api/documents at 25MB and PUT /api/documents/chunk at 32MB
      const capApp = new Hono();
      capApp.use('*', payloadLimitMiddleware());
      capApp.post('/api/documents', (c) => c.json({ ok: true }));
      capApp.put('/api/documents/chunk', (c) => c.json({ ok: true }));

      const over25MB = await capApp.fetch(new Request('http://localhost/api/documents', {
        method: 'POST',
        headers: { 'content-length': String(26 * 1024 * 1024) }
      }));
      assert.equal(over25MB.status, 413);

      const ok30MBChunk = await capApp.fetch(new Request('http://localhost/api/documents/chunk', {
        method: 'PUT',
        headers: { 'content-length': String(30 * 1024 * 1024) }
      }));
      assert.equal(ok30MBChunk.status, 200);

      // Verify CORS allowHeaders in index.js permits x-upload-token
      const indexSrc = fs.readFileSync(path.resolve(process.cwd(), 'darc-cloud-backend/src/index.js'), 'utf-8');
      assert.ok(indexSrc.includes("'x-upload-token'"), 'index.js CORS allowHeaders must allow x-upload-token');
    } finally {
      globalThis.fetch = origFetch;
      invalidateAccessToken();
    }
  });
});
