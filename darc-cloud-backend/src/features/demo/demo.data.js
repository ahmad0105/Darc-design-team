// DARC Design Team — Enterprise Showcase Demo Dataset (Engineered for Demo Showcase & VIP Reviewers)
// Completely isolated from production data. High-fidelity architectural & engineering projects.

export function createDemoDataset() {
  const now = new Date();
  const dateStr = (offsetDays) => new Date(Date.now() + offsetDays * 86400000).toISOString();
  const dateOnlyStr = (offsetDays) => new Date(Date.now() + offsetDays * 86400000).toISOString().split('T')[0];

  const demoUsers = [
    {
      id: 'usr_demo',
      name: 'Demo',
      nameEn: 'Demo',
      email: 'demo@darc-design.bond',
      jobTitleAr: 'مستعرض تجريبي (كامل الصلاحيات)',
      jobTitleEn: 'Demo Reviewer (Full Access)',
      roleId: 'admin',
      status: 'active',
      avatarColor: '#0d6269',
      avatarUrl: null
    },
    {
      id: 'usr_demo_arch',
      name: 'م. فهد القحطاني',
      nameEn: 'Eng. Fahad Al-Qahtani',
      email: 'fahad.q@darc.demo',
      jobTitleAr: 'رئيس قسم التصميم المعماري',
      jobTitleEn: 'Head of Architectural Design',
      roleId: 'discipline_lead',
      status: 'active',
      avatarColor: '#2563eb',
      avatarUrl: null
    },
    {
      id: 'usr_demo_int',
      name: 'نورة المنصور',
      nameEn: 'Noura Al-Mansoor',
      email: 'noura.m@darc.demo',
      jobTitleAr: 'كبيرة مهندسي الديكور والتأثيث',
      jobTitleEn: 'Senior Interior Design Engineer',
      roleId: 'discipline_lead',
      status: 'active',
      avatarColor: '#d97706',
      avatarUrl: null
    },
    {
      id: 'usr_demo_struct',
      name: 'م. طارق العلي',
      nameEn: 'Eng. Tariq Al-Ali',
      email: 'tariq.a@darc.demo',
      jobTitleAr: 'مهندس إنشائي معتمد',
      jobTitleEn: 'Chartered Structural Engineer',
      roleId: 'team_member',
      status: 'active',
      avatarColor: '#7c3aed',
      avatarUrl: null
    },
    {
      id: 'usr_demo_mep',
      name: 'م. حسام الدين',
      nameEn: 'Eng. Hossam El-Din',
      email: 'hossam.e@darc.demo',
      jobTitleAr: 'مهندس كهروميكانيك (MEP Lead)',
      jobTitleEn: 'Lead MEP Engineer',
      roleId: 'discipline_lead',
      status: 'active',
      avatarColor: '#059669',
      avatarUrl: null
    },
    {
      id: 'usr_demo_3d',
      name: 'كريم البغدادي',
      nameEn: 'Kareem Al-Baghdadi',
      email: 'kareem.b@darc.demo',
      jobTitleAr: 'فنان إظهار معماري ثلاثي الأبعاد (CGI/VR)',
      jobTitleEn: 'Lead 3D & VR Visualizer',
      roleId: 'team_member',
      status: 'active',
      avatarColor: '#db2777',
      avatarUrl: null
    }
  ];

  const demoProjects = [
    {
      id: 'prj_demo_villa',
      code: 'DARC-26-001',
      nameAr: 'فيلا نخلة جميرا الفاخرة (Palm Signature Villa)',
      nameEn: 'Palm Jumeirah Signature Villa',
      clientAr: 'مجموعة الفطيم العقارية',
      clientEn: 'Al Futtaim Real Estate Group',
      descriptionAr: 'قصر شاطئي معاصر بمساحة 2,400م² يجمع بين الواجهات الزجاجية الذكية والتكسيات الحجرية الفاخرة مع نظام أتمتة كامل وتنسيق حدائق مستدام.',
      descriptionEn: 'Contemporary beachfront mansion of 2,400m² combining smart glass facades, natural stone cladding, and full home automation.',
      lifecycle: 'active',
      health: 'on_track',
      startDate: dateOnlyStr(-45),
      dueDate: dateOnlyStr(60),
      managerId: 'usr_demo',
      progress: 82,
      progressMode: 'weighted',
      demo: true,
      createdAt: dateStr(-45),
      updatedAt: dateStr(-1),
      memberCount: 5,
      memberIds: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_struct', 'usr_demo_mep'],
      members: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_struct', 'usr_demo_mep'],
      manager: { id: 'usr_demo', name: 'Demo', nameEn: 'Demo' }
    },
    {
      id: 'prj_demo_tower',
      code: 'DARC-26-002',
      nameAr: 'برج الأفق التجاري الإداري (Skyline Commercial Tower)',
      nameEn: 'Skyline Commercial Business Tower',
      clientAr: 'شركة دار الأركان للاستثمار',
      clientEn: 'Dar Al Arkan Investment Co.',
      descriptionAr: 'برج إداري بارتفاع 34 طابقاً حائز على تقييم LEED Platinum الذهبي للاستدامة، يتضمن مكاتب ذكية ومساحات عمل مشتركة ومهبط طائرات مروحية.',
      descriptionEn: '34-story grade-A business tower targeting LEED Platinum sustainability certification with premium flexible workspaces.',
      lifecycle: 'active',
      health: 'at_risk',
      startDate: dateOnlyStr(-90),
      dueDate: dateOnlyStr(30),
      managerId: 'usr_demo_arch',
      progress: 68,
      progressMode: 'weighted',
      demo: true,
      createdAt: dateStr(-90),
      updatedAt: dateStr(-2),
      memberCount: 6,
      memberIds: ['usr_demo', 'usr_demo_arch', 'usr_demo_struct', 'usr_demo_mep', 'usr_demo_3d', 'usr_demo_int'],
      members: ['usr_demo', 'usr_demo_arch', 'usr_demo_struct', 'usr_demo_mep', 'usr_demo_3d', 'usr_demo_int'],
      manager: { id: 'usr_demo_arch', name: 'م. فهد القحطاني', nameEn: 'Eng. Fahad Al-Qahtani' }
    },
    {
      id: 'prj_demo_resort',
      code: 'DARC-26-003',
      nameAr: 'منتجع ومحمية الساحل البيئي (Red Sea Eco-Resort)',
      nameEn: 'Red Sea Eco-Luxury Coastal Resort',
      clientAr: 'شركة البحر الأحمر للتطوير',
      clientEn: 'Red Sea Global Development',
      descriptionAr: 'منتجع سياحي فاخر يتضمن 45 شاليهاً فوق الماء وفندق بوتيك 5 نجوم مع محطة توليد طاقة شمسية مستقلة ومحطة تحلية مياه صديقة للبيئة.',
      descriptionEn: 'Ultra-luxury eco-resort featuring 45 overwater villas, boutique spa facilities, and zero-carbon solar microgrid.',
      lifecycle: 'active',
      health: 'on_track',
      startDate: dateOnlyStr(-120),
      dueDate: dateOnlyStr(90),
      managerId: 'usr_demo',
      progress: 91,
      progressMode: 'weighted',
      demo: true,
      createdAt: dateStr(-120),
      updatedAt: dateStr(-3),
      memberCount: 5,
      memberIds: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_struct', 'usr_demo_mep'],
      members: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_struct', 'usr_demo_mep'],
      manager: { id: 'usr_demo', name: 'Demo', nameEn: 'Demo' }
    },
    {
      id: 'prj_demo_hq',
      code: 'DARC-26-004',
      nameAr: 'المقر الإقليمي لشركة التقنية المالية (FinTech Regional HQ)',
      nameEn: 'FinTech Regional Headquarters',
      clientAr: 'صندوق الاستثمارات والتقنية',
      clientEn: 'Venture & Tech Growth Fund',
      descriptionAr: 'تصميم داخلي وتنفيذي فائق العصرية بمساحة 4,800م² يركز على بيئة العمل الهجينة (Hybrid Workspaces) ومختبرات الابتكار الرقمي.',
      descriptionEn: 'Modern interior design and fit-out package across 4,800m² accommodating collaborative hubs, trading floors, and executive suites.',
      lifecycle: 'completed',
      health: 'on_track',
      startDate: dateOnlyStr(-180),
      dueDate: dateOnlyStr(-10),
      managerId: 'usr_demo_int',
      progress: 100,
      progressMode: 'weighted',
      demo: true,
      createdAt: dateStr(-180),
      updatedAt: dateStr(-10),
      memberCount: 4,
      memberIds: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_mep'],
      members: ['usr_demo', 'usr_demo_arch', 'usr_demo_int', 'usr_demo_mep'],
      manager: { id: 'usr_demo_int', name: 'نورة المنصور', nameEn: 'Noura Al-Mansoor' }
    }
  ];

  const demoTasks = [
    // Villa Tasks
    {
      id: 'tsk_demo_01',
      projectId: 'prj_demo_villa',
      titleAr: 'المخططات المعمارية التنفيذية الكاملة (Detailed Architectural Package)',
      titleEn: 'Detailed Architectural Working Drawings',
      descriptionAr: 'إعداد المساقط الأفقية والواجهات والقطاعات التفصيلية لجميع أدوار الفيلا بما يشمل تفاصيل العزل والتشطيبات.',
      descriptionEn: 'Complete architectural layout plans, building elevations, and construction cross-sections with material callouts.',
      status: 'done',
      priority: 'high',
      weight: 15,
      progress: 100,
      assigneeId: 'usr_demo_arch',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-40),
      dueDate: dateOnlyStr(-15),
      createdAt: dateStr(-40),
      updatedAt: dateStr(-15)
    },
    {
      id: 'tsk_demo_02',
      projectId: 'prj_demo_villa',
      titleAr: 'مخططات الأسقف المعلقة وتوزيع الإنارة الذكية (Reflected Ceiling & Lighting)',
      titleEn: 'Reflected Ceiling Plans & Smart Lighting',
      descriptionAr: 'تنسيق مجاري التكييف المخفي وتوزيع سبوتات الإنارة المخفية وأنظمة الصوت الحائطي ومستشعرات الحركة.',
      descriptionEn: 'Coordination of ducted AC grilles, linear architectural lighting, acoustic plaster, and presence sensors.',
      status: 'review',
      priority: 'urgent',
      weight: 12,
      progress: 80,
      assigneeId: 'usr_demo_int',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-20),
      dueDate: dateOnlyStr(3),
      createdAt: dateStr(-20),
      updatedAt: dateStr(-1)
    },
    {
      id: 'tsk_demo_03',
      projectId: 'prj_demo_villa',
      titleAr: 'تصاميم الإظهار المعماري والواقع الافتراضي 3D (Photorealistic CGI & VR Walkthrough)',
      titleEn: '3D Photorealistic Renders & VR Tour',
      descriptionAr: 'رندرات فائقة الدقة 4K للمجلس الرئيسي وغرفة المعيشة والواجهة الخارجية والحديقة المائية.',
      descriptionEn: '4K photorealistic architectural CGI visualizations for main majlis, master suite, and exterior landscape.',
      status: 'done',
      priority: 'medium',
      weight: 10,
      progress: 100,
      assigneeId: 'usr_demo_3d',
      reviewerId: 'usr_demo_int',
      startDate: dateOnlyStr(-30),
      dueDate: dateOnlyStr(-5),
      createdAt: dateStr(-30),
      updatedAt: dateStr(-5)
    },
    {
      id: 'tsk_demo_04',
      projectId: 'prj_demo_villa',
      titleAr: 'مخططات شبكة التكييف المركزي والمياه (HVAC & Plumbing Engineering)',
      titleEn: 'HVAC Ductwork & Plumbing Schematics',
      descriptionAr: 'حساب الأحمال الحرارية واختيار وحدات VRF ومسارات التغذية والصرف وتفاصيل حوض السباحة المتدفق.',
      descriptionEn: 'Cooling load calculations, VRF equipment schedules, pipe routing, and infinity pool filtration design.',
      status: 'in_progress',
      priority: 'high',
      weight: 10,
      progress: 50,
      assigneeId: 'usr_demo_mep',
      reviewerId: 'usr_demo_arch',
      startDate: dateOnlyStr(-10),
      dueDate: dateOnlyStr(15),
      createdAt: dateStr(-10),
      updatedAt: dateStr(-1)
    },
    {
      id: 'tsk_demo_05',
      projectId: 'prj_demo_villa',
      titleAr: 'جدول تشطيبات المواد واختيار الرخام والخشب (FF&E Specification Schedule)',
      titleEn: 'Interior FF&E Finishes & Specifications',
      descriptionAr: 'اعتماد عينات الرخام الإيطالي كلكتا، وألواح الخشب الجوزي الطبيعي، والأقمشة المقاومة للبقع.',
      descriptionEn: 'Selection schedule for Calacatta marble, American walnut paneling, and custom joinery detailing.',
      status: 'approval',
      priority: 'high',
      weight: 8,
      progress: 80,
      assigneeId: 'usr_demo_int',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-5),
      dueDate: dateOnlyStr(7),
      createdAt: dateStr(-5),
      updatedAt: dateStr(-1)
    },

    // Tower Tasks
    {
      id: 'tsk_demo_06',
      projectId: 'prj_demo_tower',
      titleAr: 'دراسة الرياح والتحليل الإنشائي للأبراج العالية (Wind Tunnel & Seismic Modeling)',
      titleEn: 'Wind Tunnel Testing & Seismic Structural Analysis',
      descriptionAr: 'محاكاة قوى الرياح والزلازل بالاعتماد على برمجيات ETABS و SAFE للتأكد من جساءة النواة الخرسانية.',
      descriptionEn: 'Dynamic structural wind load simulation and lateral drift checks for concrete core shear walls.',
      status: 'done',
      priority: 'urgent',
      weight: 20,
      progress: 100,
      assigneeId: 'usr_demo_struct',
      reviewerId: 'usr_demo_arch',
      startDate: dateOnlyStr(-80),
      dueDate: dateOnlyStr(-40),
      createdAt: dateStr(-80),
      updatedAt: dateStr(-40)
    },
    {
      id: 'tsk_demo_07',
      projectId: 'prj_demo_tower',
      titleAr: 'تفاصيل الواجهات الزجاجية المزدوجة (Unitized Curtain Wall Facade)',
      titleEn: 'Unitized Curtain Wall Engineering & Thermal Analysis',
      descriptionAr: 'تصميم قطاعات الألمنيوم الحرارية المانعة للتسرب والزجاج المزدوج Low-E مع دراسة التمدد الحراري.',
      descriptionEn: 'Engineering unitized curtain wall cassettes, thermal breaks, acoustic seals, and anchor brackets.',
      status: 'in_progress',
      priority: 'urgent',
      weight: 18,
      progress: 50,
      assigneeId: 'usr_demo_arch',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-25),
      dueDate: dateOnlyStr(10),
      createdAt: dateStr(-25),
      updatedAt: dateStr(-2)
    },
    {
      id: 'tsk_demo_08',
      projectId: 'prj_demo_tower',
      titleAr: 'نظام إدارة المبنى الذكي ومكافحة الحريق (BMS & Fire Life Safety Strategy)',
      titleEn: 'Building Management System & Fire Safety Strategy',
      descriptionAr: 'مخططات مصاعد الهروب السريعة ومضخات الحريق وشبكة المرشات الأوتوماتيكية مع غرف التحكم الرئيسية.',
      descriptionEn: 'High-rise evacuation lifts, fire pump sizing, sprinkler riser diagrams, and central BMS telemetry.',
      status: 'review',
      priority: 'high',
      weight: 15,
      progress: 80,
      assigneeId: 'usr_demo_mep',
      reviewerId: 'usr_demo_arch',
      startDate: dateOnlyStr(-15),
      dueDate: dateOnlyStr(5),
      createdAt: dateStr(-15),
      updatedAt: dateStr(-1)
    },

    // Eco Resort Tasks
    {
      id: 'tsk_demo_09',
      projectId: 'prj_demo_resort',
      titleAr: 'المخطط العام وتوزيع الشاليهات البحرية (Master Plan & Overwater Jetty)',
      titleEn: 'Coastal Master Plan & Overwater Jetty Layout',
      descriptionAr: 'توزيع الشاليهات فوق الركائز البحرية مع دراسة حركة التيارات البحرية وحماية الشعب المرجانية.',
      descriptionEn: 'Environmental zoning, overwater boardwalk piling layouts, and coral reef conservation setbacks.',
      status: 'done',
      priority: 'high',
      weight: 25,
      progress: 100,
      assigneeId: 'usr_demo_arch',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-110),
      dueDate: dateOnlyStr(-70),
      createdAt: dateStr(-110),
      updatedAt: dateStr(-70)
    },
    {
      id: 'tsk_demo_10',
      projectId: 'prj_demo_resort',
      titleAr: 'اعتماد مخرجات التصميم المستدام وتقييم الأثر البيئي (EIA & Green Certification)',
      titleEn: 'Environmental Impact Assessment & Zero-Carbon Protocol',
      descriptionAr: 'إعداد التقارير الفنية المعتمدة لتقليل الانبعاثات الكربونية بنسبة 85% واستخدام مواد بناء محلية طبيعية.',
      descriptionEn: 'Technical submissions confirming 85% carbon reduction through locally sourced timber and rammed earth.',
      status: 'done',
      priority: 'medium',
      weight: 20,
      progress: 100,
      assigneeId: 'usr_demo_arch',
      reviewerId: 'usr_demo',
      startDate: dateOnlyStr(-60),
      dueDate: dateOnlyStr(-20),
      createdAt: dateStr(-60),
      updatedAt: dateStr(-20)
    }
  ];

  const demoDocuments = [
    {
      id: 'doc_demo_01',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_01',
      originalName: 'DARC-VILLA-ARCH-A101_Rev03.pdf',
      diskFilename: '/assets/DARC-VILLA-ARCH-A101_Rev03.pdf',
      driveFileId: 'demo_file_01',
      viewLink: '/assets/DARC-VILLA-ARCH-A101_Rev03.pdf',
      mimeType: 'application/pdf',
      size: 14.8 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-15)
    },
    {
      id: 'doc_demo_02',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_03',
      originalName: 'PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg',
      diskFilename: '/assets/PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg',
      driveFileId: 'demo_file_02',
      viewLink: '/assets/PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg',
      mimeType: 'image/jpeg',
      size: 8.4 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_3d',
      createdAt: dateStr(-5)
    },
    {
      id: 'doc_demo_03',
      projectId: 'prj_demo_tower',
      taskId: 'tsk_demo_07',
      originalName: 'SKYLINE-CW-SECTION-DETAILS-DWG.pdf',
      diskFilename: '/assets/SKYLINE-CW-SECTION-DETAILS-DWG.pdf',
      driveFileId: 'demo_file_03',
      viewLink: '/assets/SKYLINE-CW-SECTION-DETAILS-DWG.pdf',
      mimeType: 'application/pdf',
      size: 22.1 * 1024 * 1024,
      status: 'review',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-2)
    },
    {
      id: 'doc_demo_04',
      projectId: 'prj_demo_resort',
      taskId: 'tsk_demo_09',
      originalName: 'RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf',
      diskFilename: '/assets/RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf',
      driveFileId: 'demo_file_04',
      viewLink: '/assets/RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf',
      mimeType: 'application/pdf',
      size: 35.6 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-70)
    },
    {
      id: 'doc_demo_05',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_02',
      originalName: 'DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4',
      diskFilename: '/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4',
      driveFileId: 'demo_file_05',
      viewLink: '/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4',
      mimeType: 'video/mp4',
      size: 48.2 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-10)
    },
    {
      id: 'doc_demo_06',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_04',
      originalName: 'DARC-STRUCTURAL-LAYOUT-V2.dwg',
      diskFilename: '/assets/DARC-STRUCTURAL-LAYOUT-V2.dwg',
      driveFileId: 'demo_file_06',
      viewLink: '/assets/DARC-STRUCTURAL-LAYOUT-V2.dwg',
      mimeType: 'application/acad',
      size: 18.5 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-8)
    },
    {
      id: 'doc_demo_07',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_01',
      originalName: 'DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx',
      diskFilename: '/assets/DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx',
      driveFileId: 'demo_file_07',
      viewLink: '/assets/DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      size: 4.2 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo',
      createdAt: dateStr(-4)
    },
    {
      id: 'doc_demo_08',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_01',
      originalName: 'DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx',
      diskFilename: '/assets/DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx',
      driveFileId: 'demo_file_08',
      viewLink: '/assets/DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 6.8 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_arch',
      createdAt: dateStr(-3)
    },
    {
      id: 'doc_demo_09',
      projectId: 'prj_demo_villa',
      taskId: 'tsk_demo_03',
      originalName: 'DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx',
      diskFilename: '/assets/DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx',
      driveFileId: 'demo_file_09',
      viewLink: '/assets/DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx',
      mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      size: 32.4 * 1024 * 1024,
      status: 'approved',
      uploaderId: 'usr_demo_3d',
      createdAt: dateStr(-1)
    }
  ];

  const demoComments = [
    {
      id: 'cmt_demo_01',
      taskId: 'tsk_demo_02',
      userId: 'usr_demo_int',
      content: 'تم تحديث ارتفاعات الأسقف الجبسية في الصالة لتصبح 3.80م صافي بعد التنسيق مع مهندس التكييف @م.حسامالدين.',
      createdAt: dateStr(-2)
    },
    {
      id: 'cmt_demo_02',
      taskId: 'tsk_demo_02',
      userId: 'usr_demo_mep',
      content: 'ممتاز جداً، قمنا بتعديل مجاري الهواء (Ducts) لتكون مضغوطة بعرض 25 سم لضمان عدم التعارض مع الإضاءة المخفية.',
      createdAt: dateStr(-1)
    },
    {
      id: 'cmt_demo_03',
      taskId: 'tsk_demo_07',
      userId: 'usr_demo',
      content: 'يرجى التأكد من مطابقة معامل نفاذية الحرارة (U-Value) لاشتراطات كود البناء الحديث قبل مرحلة التوريد.',
      createdAt: dateStr(-1)
    }
  ];

  const demoNotifications = [
    {
      id: 'notif_demo_01',
      userId: 'usr_demo',
      type: 'mention',
      titleAr: 'تم ذكرك في تعليق 📢',
      titleEn: 'Mentioned in Comment 📢',
      messageAr: 'تمت الإشارة إليك في مخططات الأسقف المعلقة لمشروع فيلا نخلة جميرا.',
      messageEn: 'You were mentioned in the false ceiling drawings for Palm Jumeirah Villa.',
      content: 'تمت الإشارة إليك في مخططات الأسقف المعلقة لمشروع فيلا نخلة جميرا.',
      taskId: 'tsk_demo_02',
      projectId: 'prj_demo_villa',
      read: false,
      readAt: null,
      createdAt: dateStr(-1)
    },
    {
      id: 'notif_demo_02',
      userId: 'usr_demo',
      type: 'document_approved',
      titleAr: 'تم اعتماد المخطط الهندسي بنجاح ✅',
      titleEn: 'Engineering Drawing Approved Successfully ✅',
      messageAr: 'تم اعتماد المخططات المعمارية التنفيذية الكاملة بنجاح.',
      messageEn: 'The full architectural construction drawings have been approved successfully.',
      content: 'تم اعتماد المخططات المعمارية التنفيذية الكاملة بنجاح.',
      taskId: 'tsk_demo_01',
      projectId: 'prj_demo_villa',
      read: true,
      readAt: dateStr(-4),
      createdAt: dateStr(-5)
    },
    {
      id: 'notif_demo_03',
      userId: 'usr_demo',
      type: 'document_review',
      titleAr: 'طلب مراجعة وتدقيق مخطط تنفيذي 📐',
      titleEn: 'Executive Drawing Review Requested 📐',
      messageAr: 'تم رفع الإصدار الجديد Rev-03 لمخططات واجهات برج لوسيل الإداري للمراجعة والتدقيق الفني.',
      messageEn: 'New revision Rev-03 of Lusail Commercial Tower elevations submitted for technical review.',
      content: 'تم رفع الإصدار الجديد Rev-03 لمخططات واجهات برج لوسيل الإداري للمراجعة والتدقيق الفني.',
      documentId: 'doc_demo_01',
      projectId: 'prj_demo_tower',
      read: false,
      readAt: null,
      createdAt: dateStr(0)
    },
    {
      id: 'notif_demo_04',
      userId: 'usr_demo',
      type: 'task_assigned',
      titleAr: 'تم إسناد مهمة هندسية جديدة 📋',
      titleEn: 'New Engineering Task Assigned 📋',
      messageAr: 'تم إسناد مهمة "إعداد كراسة المواصفات الفنية وجداول الكميات (BOQ)" إليك لمشروع برج لوسيل.',
      messageEn: 'Task "Preparation of Technical Specifications & BOQ" assigned to you for Lusail Tower.',
      content: 'تم إسناد مهمة "إعداد كراسة المواصفات الفنية وجداول الكميات (BOQ)" إليك لمشروع برج لوسيل.',
      taskId: 'tsk_demo_03',
      projectId: 'prj_demo_tower',
      read: false,
      readAt: null,
      createdAt: dateStr(-1)
    },
    {
      id: 'notif_demo_05',
      userId: 'usr_demo',
      type: 'reminder',
      titleAr: 'تذكير بموعد تسليم مرحلي ⏰',
      titleEn: 'Milestone Deadline Reminder ⏰',
      messageAr: 'تذكير باقتراب الموعد النهائي لاعتماد المخططات الإنشائية لمشروع منتجع جزيرة السعديات.',
      messageEn: 'Reminder: Structural drawings milestone for Saadiyat Island Resort is approaching.',
      content: 'تذكير باقتراب الموعد النهائي لاعتماد المخططات الإنشائية لمشروع منتجع جزيرة السعديات.',
      taskId: 'tsk_demo_04',
      projectId: 'prj_demo_resort',
      read: true,
      readAt: dateStr(-2),
      createdAt: dateStr(-3)
    }
  ];

  const demoAuditLogs = [
    {
      id: 'aud_demo_01',
      userId: 'usr_demo_arch',
      action: 'create',
      entityType: 'document',
      entityId: 'doc_demo_01',
      details: { name: 'DARC-VILLA-ARCH-A101_Rev03.pdf', status: 'approved', discipline: 'معماري' },
      createdAt: dateStr(-12)
    },
    {
      id: 'aud_demo_02',
      userId: 'usr_demo_int',
      action: 'update',
      entityType: 'task',
      entityId: 'tsk_demo_02',
      details: { title: 'مخططات الأسقف وتوزيع الإنارة المودرن', oldStatus: 'in_progress', newStatus: 'review', progress: 80 },
      createdAt: dateStr(-4)
    },
    {
      id: 'aud_demo_03',
      userId: 'usr_demo_struct',
      action: 'create',
      entityType: 'document',
      entityId: 'doc_demo_04',
      details: { name: 'DARC-MALL-STRUCT-CALC_S200.pdf', size: 18450000, discipline: 'إنشائي' },
      createdAt: dateStr(-3)
    },
    {
      id: 'aud_demo_04',
      userId: 'usr_demo_mep',
      action: 'status_change',
      entityType: 'task',
      entityId: 'tsk_demo_04',
      details: { title: 'شبكة التكييف المركزي HVAC ومجاري الهواء', oldStatus: 'review', newStatus: 'approval' },
      createdAt: dateStr(-2)
    },
    {
      id: 'aud_demo_05',
      userId: 'usr_demo',
      action: 'export_report',
      entityType: 'report',
      entityId: 'rep_portfolio_01',
      details: { reportType: 'Portfolio_Progress_Excel', totalProjects: 3 },
      createdAt: dateStr(-1)
    },
    {
      id: 'aud_demo_06',
      userId: 'usr_demo_3d',
      action: 'create',
      entityType: 'document',
      entityId: 'doc_demo_03',
      details: { name: 'DARC_CGI_Render_Perspective_4K.jpg', size: 12500000 },
      createdAt: dateStr(-1)
    },
    {
      id: 'aud_demo_07',
      userId: 'usr_demo',
      action: 'login',
      entityType: 'user',
      entityId: 'usr_demo',
      details: { client: 'Edge Web Portal', authMode: 'Cloudflare Turnstile Verified', ip: 'Edge Session' },
      createdAt: dateStr(0)
    }
  ];

  const demoTrash = [
    {
      id: 'prj_demo_trashed',
      type: 'project',
      code: 'DARC-26-005',
      nameAr: 'مجمع واحة الأعمال والابتكار (Oasis Business Center)',
      nameEn: 'Oasis Business & Innovation Center',
      clientAr: 'شركة الابتكار للاستثمار العقاري',
      clientEn: 'Innovation Real Estate Investment',
      lifecycle: 'planning',
      managerId: 'usr_demo',
      deletedAt: dateStr(-8),
      createdAt: dateStr(-40)
    },
    {
      id: 'tsk_demo_trashed',
      type: 'task',
      projectId: 'prj_demo_villa',
      titleAr: 'مراجعة تقرير فحص التربة الأولي للفيلا',
      titleEn: 'Review Initial Soil Investigation Report',
      priority: 'medium',
      status: 'not_started',
      deletedAt: dateStr(-3),
      createdAt: dateStr(-20)
    },
    {
      id: 'doc_demo_trashed',
      type: 'document',
      projectId: 'prj_demo_villa',
      originalName: 'OASIS-SOIL-INVESTIGATION-DRAFT.pdf',
      mimeType: 'application/pdf',
      size: 2.4 * 1024 * 1024,
      deletedAt: dateStr(-5),
      createdAt: dateStr(-18)
    }
  ];

  return {
    updatedAt: new Date().toISOString(),
    isDemo: true,
    company: {
      name: 'DARC Design Team',
      nameAr: 'فريق دارك للتصميم والاستشارات الهندسية',
      nameEn: 'DARC Design Team & Architectural Engineering',
      logoUrl: '/company-logo.png',
      customFields: {
        whatsapp: {
          enabled: false,
          serverUrl: 'https://whatsapp.demo-gateway.local',
          apiKey: '••••••••',
          instanceName: 'darc-demo-instance',
          recipient: '+971500000000',
          notifyOnBlocked: true,
          notifyOnApproval: true,
          notifyOnDrawing: true,
          notifyOnCollectiveMention: true,
          sendGroupBroadcast: false,
          provider: 'evolution'
        }
      }
    },
    user: demoUsers[0],
    role: {
      id: 'admin',
      nameAr: 'مدير النظام (عرض تجريبي)',
      nameEn: 'System Administrator (Demo Sandbox)',
      permissions: ['*'],
      builtIn: true
    },
    projects: demoProjects,
    tasks: demoTasks,
    documents: demoDocuments,
    comments: demoComments,
    templates: [
      { id: 'tpl_demo_01', code: '01', nameAr: 'مخططات معمارية كاملة', nameEn: 'Complete Architectural Drawings', defaultWeight: 12, categoryId: 'architectural' },
      { id: 'tpl_demo_02', code: '02', nameAr: 'مخططات الجدران والتشطيبات', nameEn: 'Wall Types & Finishing Plans', defaultWeight: 6, categoryId: 'architectural' },
      { id: 'tpl_demo_03', code: '03', nameAr: 'مخططات الأسقف وتوزيع الإنارة', nameEn: 'Ceiling Plans & Lighting', defaultWeight: 6, categoryId: 'electrical' },
      { id: 'tpl_demo_04', code: '04', nameAr: 'تفاصيل أعمال الديكور والأخشاب', nameEn: 'Carpentry & Joinery Details', defaultWeight: 5, categoryId: 'interior' },
      { id: 'tpl_demo_05', code: '05', nameAr: 'رندرات إظهار ثلاثي الأبعاد 3D', nameEn: 'Photorealistic 3D Renders', defaultWeight: 8, categoryId: 'visualization' }
    ],
    users: demoUsers,
    roles: [
      { id: 'admin', nameAr: 'مدير النظام', nameEn: 'System Administrator', permissions: ['*'], builtIn: true },
      { id: 'discipline_lead', nameAr: 'رئيس قسم تخصصي', nameEn: 'Discipline Lead', permissions: ['create_tasks', 'edit_tasks', 'review_tasks'], builtIn: true },
      { id: 'team_member', nameAr: 'عضو فريق التنفيذ', nameEn: 'Team Member', permissions: ['edit_tasks', 'upload_documents'], builtIn: true }
    ],
    notifications: demoNotifications,
    reminders: [],
    trash: demoTrash,
    emailConfigured: false,
    stats: {
      activeProjects: 3,
      delayedProjects: 1,
      completedProjects: 1,
      projectCount: 4,
      openTasks: 7,
      activeTasks: 7,
      tasksInProgress: 2,
      tasksDueSoon: 2,
      dueSoon: 2,
      myTasks: 3,
      overdueTasks: 0,
      unassignedTasks: 0,
      completedTasks: 3,
      pendingApprovals: 3
    },
    auditLogs: demoAuditLogs
  };
}
