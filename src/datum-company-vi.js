import { datumBrand } from './datum-brand.js';

const source = slug => `https://datumhq.com/vi/${slug}/`;

const testimonials = [
  {
    name: 'Sanjiv Vohra',
    role: 'Chủ tịch kiêm Tổng Giám đốc',
    company: 'Security Bank',
    description: 'Ông nhắc đến vai trò của Datum và các đối tác trong việc hiện đại hóa hệ thống ngân hàng, triển khai thanh toán theo thời gian thực, quản lý tiền mặt, thanh khoản và khởi tạo khoản vay.',
    source: source('success-story-2'),
  },
  {
    name: 'Chuong Thai',
    role: 'Trưởng bộ phận Ứng dụng',
    company: 'BAOVIET Bank',
    description: 'Ông chia sẻ rằng việc hợp tác với Datum đã giúp đội ngũ cải thiện hiệu quả tự động hóa, giảm chi phí vận hành và hỗ trợ các đơn vị kinh doanh.',
    source: source('success-story-2'),
  },
];

export const datumHomeVi = {
  title: 'Tiên phong Kiến tạo Tương lai số',
  description: 'Datum là đối tác đáng tin cậy của doanh nghiệp trong chuyển đổi số, tích hợp liền mạch các giải pháp Điện toán Đám mây, Kỹ thuật phần mềm, và Dữ liệu & AI để giúp doanh nghiệp mở rộng quy mô, đổi mới và luôn dẫn đầu.',
  cta: 'Đặt lịch tư vấn cùng Chuyên gia Datum',
  source: datumBrand.languageRoutes.vi,
  metrics: [
    { value: '220+', label: 'Chuyên gia' },
    { value: '20+', label: 'Kiến trúc sư giải pháp' },
    { value: '70+', label: 'Chuyên gia đám mây có chứng chỉ' },
    { value: '130+', label: 'Nhân sự kỹ thuật giàu kinh nghiệm' },
    { value: '+100', label: 'Câu chuyện thành công của khách hàng' },
    { value: '+33', label: 'Tốc độ tăng trưởng kép doanh thu trong 6 năm qua' },
    { value: '100%', label: 'Tỷ lệ triển khai thành công' },
  ],
  sections: [
    {
      title: 'Điều gì làm Datum trở nên khác biệt',
      bullets: [
        'Dữ liệu và AI hỗ trợ doanh nghiệp phân tích thông tin, ra quyết định và xây dựng chiến lược.',
        'Điện toán đám mây giúp doanh nghiệp mở rộng, bảo mật và vận hành hạ tầng hiệu quả.',
        'Kỹ thuật phần mềm bao gồm ứng dụng tùy chỉnh và hệ thống doanh nghiệp.',
      ],
    },
    {
      title: 'Giải pháp',
      bullets: [
        'Kỹ thuật nền tảng số xây dựng hạ tầng linh hoạt, có thể mở rộng.',
        'Chuyển đổi số hiện đại hóa vận hành và cải thiện trải nghiệm khách hàng.',
        'Tích hợp toàn diện kết nối hệ thống để cải thiện hiệu suất và tăng cường bảo mật.',
      ],
    },
    {
      title: 'Tại sao doanh nghiệp nên chọn Datum',
      bullets: [
        'Bắt đầu từ mục tiêu và thách thức thực tế của doanh nghiệp.',
        'Trao đổi thường xuyên để các bên nắm rõ tiến độ và thống nhất cách triển khai.',
        'Đội ngũ kỹ thuật đồng hành từ thiết kế đến triển khai giải pháp.',
      ],
    },
    {
      title: 'Câu chuyện thành công',
      bullets: [
        'Một ngân hàng tại Philippines xây dựng nền tảng AWS bảo mật để hiện đại hóa các kênh ngân hàng số.',
        'Một ngân hàng triển khai Amazon EKS tự động hóa cho hệ thống microservices.',
      ],
    },
    {
      title: 'Về Datum',
      paragraphs: ['Được thành lập vào năm 2017, Datum là công ty tư vấn về kỹ thuật và chuyển đổi số có trụ sở tại Auckland, New Zealand. Chúng tôi đã hợp tác với các doanh nghiệp ở mọi quy mô từ các startup đầy tham vọng đến một trong bốn ngân hàng lớn nhất của Úc để cung cấp phần mềm chất lượng cao và thúc đẩy quá trình chuyển đổi số.'],
    },
    {
      title: 'Năng lực của Datum',
      paragraphs: ['Đội ngũ hiện đại hóa nền tảng và dữ liệu, tăng cường bảo mật và cải thiện tự động hóa trong quá trình chuyển đổi lên đám mây.'],
    },
    {
      title: 'Đối tác của chúng tôi',
      paragraphs: ['Datum giới thiệu AWS, Backbase, Thought Machine, Databricks và Datadog trong phần đối tác. Hình ảnh trên trang còn có Huawei và các chứng chỉ kỹ thuật.'],
    },
    {
      title: 'Khách hàng của chúng tôi',
      paragraphs: ['Trang chủ giới thiệu TymeGlobal, Security Bank, BDO Unibank, BAC A BANK, TPBank, BAOVIET Bank và Maoneng. Phản hồi từ khách hàng đề cập đến thanh toán theo thời gian thực, tự động hóa và chi phí vận hành.'],
    },
    {
      title: 'Đặt lịch tư vấn',
      paragraphs: ['Doanh nghiệp có thể trao đổi với chuyên gia Datum về kế hoạch hiện đại hóa công nghệ.'],
    },
    {
      title: 'Địa điểm',
      paragraphs: ['Datum phục vụ khách hàng tại châu Á – Thái Bình Dương, với các văn phòng tại New Zealand, Úc, Việt Nam và Philippines.'],
    },
  ],
  testimonials,
};

export const datumContactVi = {
  ...datumBrand.contact,
  source: source('contact-us'),
  offices: [
    { ...datumBrand.contact.offices[0], country: 'New Zealand' },
    { ...datumBrand.contact.offices[1], country: 'Úc' },
    {
      ...datumBrand.contact.offices[2],
      country: 'Việt Nam',
      address: 'Số 52-54-56, Đường B2, Khu phố 4, Phường An Khánh, TP. Hồ Chí Minh, Việt Nam',
    },
    { ...datumBrand.contact.offices[3], country: 'Philippines' },
  ],
};

const leaders = [
  ['nick-nguyen', 'Nguyễn Trung Nghĩa', 'Tổng Giám đốc (CEO)', 'Với hơn 20 năm kinh nghiệm, ông là lãnh đạo công nghệ giàu nhiệt huyết, chuyên thiết kế và triển khai các hệ thống bảo mật, dễ mở rộng, lấy khách hàng làm trung tâm. Ông có kinh nghiệm sâu trong lĩnh vực Tài chính, Năng lượng tái tạo và Viễn thông tại ASEAN và ANZ.'],
  ['cordelius-azarcon', 'Cordelius Azarcon', 'Chủ tịch Datum Philippines', 'Giám đốc điều hành cấp cao định hướng kết quả với hơn 32 năm kinh nghiệm trong kinh doanh, vận hành, công nghệ và viễn thông, chuyên về thành lập công ty, quản lý lợi nhuận, tái cấu trúc, và lãnh đạo nhân sự mạnh mẽ về thương mại, kỹ thuật và nhân sự.'],
  ['dinh-phu-minh', 'Đinh Phú Minh', 'Giám đốc Thương mại (CCO)', 'Với gần 25 năm kinh nghiệm trong lĩnh vực ngân hàng và dịch vụ tài chính, ông đã đảm nhiệm nhiều vị trí lãnh đạo tại Vietcombank, BIDV, VIB, SeABank và SHB. Ông có chuyên môn trong dẫn dắt chiến lược thương mại, tăng trưởng kinh doanh và phát triển đối tác chiến lược, kết nối chuyên môn ngành với các giải pháp đổi mới cho khối Ngân hàng, Tài chính và Chính phủ'],
  ['keanu-ung', 'Ưng Đình Khuê', 'Trưởng bộ phận Triển khai Dự án kiêm Trưởng bộ phận Thương mại', 'Với hơn 12 năm kinh nghiệm, ông là chuyên gia về chuyển đổi Ngân hàng số, hỗ trợ các tổ chức tài chính xây dựng chiến lược kinh doanh và triển khai ngân hàng số toàn diện. Ông có chuyên môn về tư vấn chiến lược, chuyển đổi nền tảng đám mây và quản lý các chương trình chuyển đổi quy mô lớn, giúp các ngân hàng tại ASEAN thúc đẩy đổi mới và tăng trưởng bền vững.'],
  ['michael-nguyen', 'Nguyễn Thanh Danh', 'Trưởng bộ phận Kỹ thuật Phần mềm', 'Lãnh đạo với hơn 17 năm kinh nghiệm quản lý và triển khai thực tế, chuyên phát triển nền tảng quy mô lớn, chuyển đổi cloud và xây dựng năng lực kỹ thuật vượt trội. Trước khi gia nhập Datum, ông là thành viên lãnh đạo chủ chốt tại một công ty CNTT hàng đầu Việt Nam.'],
  ['dang-tran-chien', 'Đặng Trần Chiến', 'Trưởng bộ phận Kỹ thuật Nền tảng', 'Lãnh đạo với 15 năm kinh nghiệm trong thiết kế hạ tầng Cloud, có chứng chỉ GCP và Scrum, dẫn dắt đội ngũ kỹ thuật để thực hiện các dự án đổi mới mang tính then chốt, bao gồm production-grade cryptocurrency exchange và AI-base visual testing solution cho thị trường SaaS.'],
  ['to-vu-tuan-hung', 'Tô Vũ Tuấn Hưng', 'Trưởng bộ phận Kỹ thuật Dữ liệu', 'Lãnh đạo với 11 năm kinh nghiệm thiết kế nền tảng dữ liệu thế hệ mới và giải pháp AI đa tác nhân, dẫn dắt đội ngũ kỹ thuật xây dựng các sản phẩm dữ liệu quy mô lớn, giúp chuyển đổi những thách thức hạ tầng phức tạp thành giá trị kinh doanh đồng bộ cho doanh nghiệp.'],
];

const teamSource = source('our-team');
const team = {
  title: 'Đội ngũ Datum',
  sections: leaders.map(([, name, role, bio]) => ({ title: name, paragraphs: [role, bio] })),
  source: teamSource,
};

const publishedTeam = Object.fromEntries(leaders.map(([id, name, role, bio]) => [id, {
  title: name,
  lead: role,
  sections: [{ paragraphs: [bio] }],
  source: teamSource,
}]));

const contact = {
  title: 'Liên hệ Datum',
  sections: [
    { title: 'Liên hệ chung', paragraphs: [`${datumContactVi.email} · ${datumContactVi.phone}`] },
    ...datumContactVi.offices.map(office => ({ title: office.country, paragraphs: [office.name, office.address] })),
  ],
  source: datumContactVi.source,
};

const privacy = {
  title: 'Thông báo về Quyền riêng tư',
  lead: '01/01/2026',
  sections: [
    {
      title: 'Thông báo về Quyền riêng tư',
      paragraphs: ['Datum Consulting Group (“chúng tôi”) vận hành website datumhq.com (“website của chúng tôi”). Trang này trình bày chính sách của chúng tôi liên quan đến việc thu thập, sử dụng và tiết lộ dữ liệu cá nhân khi bạn truy cập website, cũng như các lựa chọn mà bạn có liên quan đến dữ liệu của mình. Chúng tôi sử dụng dữ liệu của bạn nhằm nâng cao và cải thiện trải nghiệm của bạn trên website. Bằng việc truy cập và sử dụng website, bạn đồng ý với việc thu thập và sử dụng thông tin như được mô tả trong Tuyên bố Quyền riêng tư này. Trừ khi được định nghĩa khác trong Tuyên bố Quyền riêng tư này, các thuật ngữ được sử dụng tại đây có cùng ý nghĩa như trong Điều khoản và Điều kiện, được đăng tải tại https://www.datumhq.com/terms-of-use/'],
    },
    {
      title: 'Thu thập và sử dụng thông tin',
      paragraphs: ['Khi bạn truy cập website của chúng tôi, chúng tôi có thể yêu cầu một số thông tin nhận dạng cá nhân để liên hệ hoặc nhận diện bạn (“Dữ liệu cá nhân”). Thông tin này có thể bao gồm, nhưng không giới hạn ở, địa chỉ email, cookie và dữ liệu sử dụng. Chúng tôi sử dụng cookie và các công nghệ theo dõi tương tự để giám sát hoạt động trên website và lưu trữ một số thông tin nhất định. Cookie là các tệp dữ liệu nhỏ có thể chứa mã định danh ẩn danh duy nhất. Các tệp này được gửi tới trình duyệt của bạn từ website của chúng tôi và lưu trữ trên thiết bị của bạn. Ngoài ra, các công nghệ theo dõi như beacon, tag và script cũng được sử dụng để thu thập và phân tích thông tin, giúp chúng tôi cải thiện và tối ưu hóa trải nghiệm của bạn trên website. Bạn có thể cấu hình trình duyệt để từ chối tất cả cookie hoặc thông báo khi có cookie được gửi. Tuy nhiên, xin lưu ý rằng nếu bạn không chấp nhận cookie, một số tính năng của website có thể không hoạt động đúng như mong đợi.'],
    },
    {
      title: 'Sử dụng dữ liệu',
      paragraphs: ['Datum Consulting Group sử dụng dữ liệu thu thập được cho nhiều mục đích, bao gồm: duy trì và cải thiện website, thông báo cho người dùng về các cập nhật, hỗ trợ tham gia các tính năng tương tác khi có sẵn, cung cấp hỗ trợ khách hàng, phân tích việc sử dụng website để nâng cao hiệu quả, cũng như xử lý các sự cố kỹ thuật để website vận hành ổn định.'],
    },
    {
      title: 'Chuyển giao dữ liệu',
      paragraphs: ['Thông tin của bạn, bao gồm Dữ liệu cá nhân, có thể được chuyển tới và lưu trữ tại các máy chủ nằm ngoài tiểu bang, tỉnh, quốc gia hoặc khu vực pháp lý nơi bạn sinh sống, nơi mà luật bảo vệ dữ liệu có thể khác nhau. Datum Consulting Group tuân thủ nghiêm ngặt các luật và tiêu chuẩn quốc tế về bảo vệ dữ liệu, đảm bảo mọi hoạt động chuyển giao được thực hiện an toàn và có trách nhiệm. Bằng việc cung cấp thông tin, bạn đồng ý với Tuyên bố Quyền riêng tư này và việc chuyển giao, xử lý dữ liệu của bạn theo đúng các quy định áp dụng. Chúng tôi thực hiện mọi biện pháp cần thiết để bảo vệ thông tin của bạn và xử lý chúng phù hợp với các thực hành bảo mật dữ liệu được công nhận và yêu cầu pháp luật.'],
    },
    {
      title: 'Công bố dữ liệu',
      paragraphs: ['Datum Consulting Group có thể công bố dữ liệu cá nhân của bạn với thiện chí nếu thấy cần thiết để: tuân thủ nghĩa vụ pháp lý, bảo vệ và thực thi quyền hoặc tài sản của Datum Consulting Group, xử lý hoặc điều tra các hành vi lạm dụng website, bảo đảm an toàn cá nhân của người dùng hoặc cộng đồng, và phòng ngừa trách nhiệm pháp lý.'],
    },
    {
      title: 'Bảo mật dữ liệu',
      paragraphs: ['Chúng tôi coi trọng sự an toàn của dữ liệu, nhưng bạn cần lưu ý rằng không có phương thức truyền tải nào qua Internet hoặc phương thức lưu trữ điện tử nào là 100% an toàn tuyệt đối. Mặc dù chúng tôi nỗ lực sử dụng các biện pháp bảo mật thương mại phù hợp để bảo vệ Dữ liệu cá nhân của bạn, chúng tôi không thể đảm bảo sự an toàn tuyệt đối.'],
    },
    {
      title: 'Nhà cung cấp dịch vụ',
      paragraphs: ['Chúng tôi có thể hợp tác với các công ty và cá nhân bên thứ ba để hỗ trợ vận hành website (“Nhà cung cấp dịch vụ”). Các đơn vị này hỗ trợ chúng tôi duy trì và cải thiện website, phân tích việc sử dụng và cung cấp một số tính năng. Nhà cung cấp dịch vụ chỉ được phép truy cập Dữ liệu cá nhân của bạn trong phạm vi cần thiết để thực hiện nhiệm vụ thay mặt chúng tôi, đồng thời bị ràng buộc theo hợp đồng phải giữ bảo mật và chỉ sử dụng dữ liệu cho mục đích đã nêu. Ví dụ, chúng tôi có thể sử dụng các công cụ bên thứ ba như Google Analytics và MailChimp để theo dõi hiệu suất website và quản lý truyền thông, đồng thời tuân thủ GDPR và các quy định liên quan khác.'],
    },
    {
      title: 'Liên kết tới website khác',
      paragraphs: ['Website của chúng tôi có thể bao gồm các liên kết tới website bên ngoài không do chúng tôi vận hành. Nếu bạn nhấp vào liên kết bên thứ ba, bạn sẽ được chuyển hướng tới website đó. Chúng tôi khuyến nghị bạn nên đọc kỹ chính sách quyền riêng tư của từng website mà bạn truy cập, vì chúng tôi không kiểm soát và không chịu trách nhiệm về nội dung, chính sách quyền riêng tư hoặc hoạt động của các website bên thứ ba.'],
    },
    {
      title: 'Thay đổi đối với chính sách quyền riêng tư',
      paragraphs: ['Chúng tôi có thể cập nhật Tuyên bố Quyền riêng tư này định kỳ. Mọi cập nhật sẽ được công bố bằng cách đăng phiên bản sửa đổi trên trang này. Nếu có thay đổi quan trọng, chúng tôi sẽ thông báo qua email và/hoặc thông báo nổi bật trên website trước khi các thay đổi có hiệu lực. “Ngày hiệu lực” ở đầu Tuyên bố Quyền riêng tư này sẽ được cập nhật tương ứng. Chúng tôi khuyến khích bạn thường xuyên kiểm tra trang này để nắm rõ các thay đổi. Các bản cập nhật sẽ có hiệu lực ngay khi được đăng tải.'],
    },
  ],
  source: source('privacy-statement'),
};

const terms = {
  title: 'Điều khoản sử dụng',
  sections: [
    {
      paragraphs: ['Chào mừng bạn đến với website của Datum Consulting Group (“Website”).Bằng việc truy cập hoặc sử dụng Website này, bạn đồng ý tuân thủ và bị ràng buộc bởi các Điều khoản Sử dụng này. Nếu bạn không đồng ý với các điều khoản, vui lòng không tiếp tục sử dụng Website.'],
    },
    {
      title: '1. Chấp nhận Điều khoản',
      paragraphs: ['Khi truy cập Website này, bạn xác nhận rằng mình đã đọc, hiểu và đồng ý với các Điều khoản Sử dụng. Các điều khoản này có thể được cập nhật định kỳ và việc bạn tiếp tục sử dụng Website đồng nghĩa với việc bạn chấp nhận các cập nhật đó.'],
    },
    {
      title: '2. Mục đích của Website',
      paragraphs: ['Website này nhằm cung cấp thông tin về Datum Consulting Group, bao gồm hồ sơ công ty, các nghiên cứu điển hình, phân tích chuyên ngành và dịch vụ tư vấn. Nội dung chỉ mang tính chất tham khảo, không được xem là lời khuyên chuyên môn hay một cam kết ràng buộc.'],
    },
    {
      title: '3. Quyền sở hữu trí tuệ',
      paragraphs: ['Tất cả nội dung trên Website, bao gồm văn bản, hình ảnh, đồ họa, logo và các tài liệu khác, là tài sản của Datum Consulting Group hoặc được cấp phép sử dụng, và được bảo vệ bởi luật sở hữu trí tuệ. Việc sử dụng, sao chép hoặc phân phối nội dung mà không được phép là hành vi bị nghiêm cấm.'],
    },
    {
      title: '4. Quy tắc ứng xử của người dùng',
      paragraphs: ['Khi sử dụng Website, bạn đồng ý:'],
      bullets: [
        'Chỉ sử dụng Website cho các mục đích hợp pháp.',
        'Không thực hiện bất kỳ hành vi nào gây gián đoạn hoặc ảnh hưởng đến hoạt động của Website.',
        'Không tải lên hoặc truyền tải nội dung gây hại, phản cảm hoặc không được phép.',
        'Datum Consulting Group có quyền hạn chế truy cập của những người dùng vi phạm các điều khoản này.',
      ],
    },
    {
      title: '5. Các hành vi bị cấm',
      paragraphs: ['Khi sử dụng Website, bạn đồng ý không thực hiện:'],
      bullets: [
        'Bất kỳ hành vi vi phạm pháp luật nào.',
        'Nỗ lực truy cập trái phép vào hệ thống, máy chủ hoặc mạng lưới của chúng tôi.',
        'Các hoạt động như sniffing, tấn công từ chối dịch vụ phân tán (DDoS), SQL injection hoặc crawling trái phép.',
        'Lạm dụng nội dung hoặc chức năng của Website theo cách gây gián đoạn hoặc ảnh hưởng đến tính bảo mật.',
        'Datum Consulting Group có quyền thực hiện các biện pháp thích hợp, bao gồm hạn chế truy cập nếu phát hiện hành vi bị cấm.',
      ],
    },
    {
      paragraphs: ['Chấm dứt quyền truy cập Chúng tôi có thể chấm dứt hoặc hạn chế quyền truy cập của bạn nếu phát hiện các hành vi bất hợp pháp, bao gồm nhưng không giới hạn ở sniffing, tấn công DDoS, SQL injection hoặc crawling trái phép. Các biện pháp này nhằm bảo vệ tính toàn vẹn và an toàn của Website và người dùng. Datum Consulting Group có quyền theo đuổi các biện pháp pháp lý đối với các cá nhân hoặc tổ chức vi phạm.'],
    },
    {
      title: '6. Liên kết bên thứ ba',
      paragraphs: ['Website có thể chứa các liên kết đến website của bên thứ ba để thuận tiện cho bạn. Datum Consulting Group không chịu trách nhiệm hay bảo đảm cho nội dung, chính sách quyền riêng tư hoặc hoạt động của các website bên ngoài này.'],
    },
    {
      title: '7. Miễn trừ trách nhiệm về bảo đảm',
      paragraphs: ['Website và nội dung được cung cấp “nguyên trạng” mà không có bất kỳ cam kết hay bảo đảm nào, dù rõ ràng hay ngụ ý. Datum Consulting Group không đảm bảo tính chính xác, đầy đủ hoặc độ tin cậy của thông tin trên Website. Chúng tôi có quyền chỉnh sửa, cập nhật hoặc gỡ bỏ bất kỳ nội dung nào trên Website mà không cần thông báo trước nhằm đảm bảo tính chính xác và phù hợp.'],
    },
    {
      title: '8. Cam kết về quyền riêng tư',
      paragraphs: ['Quyền riêng tư của bạn là điều quan trọng với chúng tôi. Để biết chi tiết về cách chúng tôi thu thập, sử dụng và bảo vệ dữ liệu cá nhân của bạn, vui lòng tham khảo Tuyên bố Quyền riêng tư. Bằng việc sử dụng Website, bạn xác nhận và đồng ý với các thực tiễn được nêu trong Tuyên bố Quyền riêng tư.'],
    },
    {
      title: '9. Giới hạn trách nhiệm',
      paragraphs: ['Trong phạm vi tối đa được pháp luật cho phép, Datum Consulting Group sẽ không chịu trách nhiệm đối với bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên hay hệ quả nào phát sinh từ việc bạn sử dụng Website hoặc dựa vào nội dung của Website.'],
    },
    {
      title: '10. Bồi thường',
      paragraphs: ['Bạn đồng ý bồi thường và miễn trừ trách nhiệm cho Datum Consulting Group trước mọi khiếu nại, thiệt hại hoặc chi phí phát sinh từ việc bạn sử dụng Website hoặc vi phạm các Điều khoản Sử dụng này.'],
    },
    {
      title: '11. Luật điều chỉnh',
      paragraphs: ['Các Điều khoản Sử dụng này được điều chỉnh bởi luật pháp New Zealand. Mọi tranh chấp phát sinh sẽ được giải quyết tại tòa án New Zealand. Đối với người dùng từ các khu vực pháp lý khác, luật địa phương có thể được áp dụng trong phạm vi bắt buộc. Datum Consulting Group cam kết tuân thủ các quy định quốc tế và địa phương có liên quan.'],
    },
    {
      title: '12. Thay đổi Điều khoản',
      paragraphs: ['Datum Consulting Group có quyền chỉnh sửa các Điều khoản Sử dụng này bất cứ lúc nào. Các cập nhật sẽ được đăng tải trên trang này, và bạn có trách nhiệm xem lại định kỳ.'],
    },
    {
      title: '13. Thông tin liên hệ',
      paragraphs: ['Nếu bạn có bất kỳ câu hỏi hoặc thắc mắc nào liên quan đến các Điều khoản Sử dụng này, vui lòng liên hệ với chúng tôi qua email: contacts@datumhq.com'],
    },
  ],
  source: source('terms-of-use'),
};

const clientPerspectives = {
  title: 'Chia sẻ từ khách hàng',
  sections: [
    {
      title: 'Sanjiv Vohra',
      paragraphs: [
        'President & CEO, Security Bank',
        'Chuyển đổi công nghệ này được củng cố nhờ các đối tác chiến lược như AWS, Accenture, IBM và Datum; cùng với các nền tảng sản phẩm cốt lõi cho phép thanh toán theo thời gian thực với nhà cung cấp phần mềm ACI Worldwide – lần đầu tiên tại thị trường Philippines; và Intellect Design Arena trong các lĩnh vực quản lý tiền mặt, thanh khoản và khởi tạo khoản vay.',
      ],
    },
    {
      title: 'Chương Thái',
      paragraphs: [
        'Head of Applications, BAOVIET Bank',
        'Sự hợp tác với Datum đã giúp chúng tôi hỗ trợ tốt hơn cho các mảng kinh doanh. Nhờ sự hướng dẫn và phối hợp chặt chẽ từ phía bạn, chúng tôi đã nâng cao hiệu quả tự động hóa và giảm chi phí vận hành.',
      ],
    },
  ],
  source: source('success-story-2'),
};

export const companyArticlesVi = {
  'datum-home': {
    title: datumHomeVi.title,
    lead: datumHomeVi.description,
    sections: [
      ...datumHomeVi.sections.slice(0, 6),
      { title: 'Datum qua các con số', bullets: datumHomeVi.metrics.map(({ value, label }) => `${value} ${label}`) },
      ...datumHomeVi.sections.slice(6),
    ],
    source: datumHomeVi.source,
  },
  'about-datum': {
    title: 'Về Datum',
    lead: 'Không chỉ là công ty tư vấn công nghệ, Datum còn là đối tác chiến lược trong quá trình chuyển đổi số.',
    sections: [
      { paragraphs: ['Chuyên môn của chúng tôi gồm: Kỹ thuật đám mây (Cloud), Dữ liệu và AI, Kỹ thuật nền tảng, và Tích hợp phần mềm. Các dịch vụ này hỗ trợ doanh nghiệp mở rộng quy mô, tối ưu hóa và bảo mật thông tin quan trọng.', 'Với kinh nghiệm chuyên sâu trong các lĩnh vực Ngân hàng, Tài chính, Năng lượng, Hàng tiêu dùng và Doanh nghiệp số, chúng tôi cung cấp các giải pháp được chuyên biệt hoá, mang lại những thay đổi tích cực đổi mới và tăng lợi thế cạnh tranh đến các doanh nghiệp.'] },
      { title: 'Đám mây, dữ liệu và AI', paragraphs: ['Datum triển khai di chuyển lên đám mây, mở rộng hạ tầng và xây dựng data lakehouse để doanh nghiệp khai thác dữ liệu phục vụ vận hành và ra quyết định.'] },
      { title: 'Kỹ thuật nền tảng', paragraphs: ['Datum tích hợp cấu hình an toàn, mã hóa, DevSecOps và yêu cầu tuân thủ từ thiết kế đến vận hành.'] },
      { title: 'Tích hợp hệ thống và dữ liệu', paragraphs: ['Datum kết nối hệ thống hiện hữu với dịch vụ đám mây, hỗ trợ di chuyển và chia sẻ dữ liệu bảo mật.'] },
      { title: 'Cách Datum triển khai', bullets: ['Đội ngũ áp dụng kinh nghiệm chuyên ngành và thiết kế theo mục tiêu, quy định của khách hàng.', 'Các dự án ngân hàng được Datum công bố đạt 99.9% thời gian hoạt động và có thể triển khai không gián đoạn.', 'Datum hỗ trợ từ chiến lược, triển khai đến tối ưu vận hành.'] },
      { title: 'Giá trị của Datum', bullets: ['Gắn lựa chọn công nghệ với chiến lược kinh doanh.', 'Rút ngắn thời gian triển khai và kiểm soát rủi ro.', 'Lắng nghe và cùng khách hàng thiết kế giải pháp.', 'Áp dụng kinh nghiệm toàn cầu vào nhu cầu và thị trường địa phương.'] },
      { title: 'Đối tác và địa điểm', paragraphs: ['Datum nêu AWS, Backbase, Thought Machine, Databricks và Datadog trong phần đối tác. Công ty công bố văn phòng ở New Zealand, Úc, Việt Nam và Philippines.'] },
    ],
    source: source('about-datum'),
  },
  'our-team': team,
  ...publishedTeam,
  careers: {
    title: 'Tuyển dụng',
    sections: [
      { title: 'Vì sao nên gia nhập Datum', bullets: ['Chủ động mỗi ngày', 'Linh hoạt để phát triển đúng chất riêng', 'Văn hóa khiến bạn tự hào về những điều mình làm', 'Tạo nên giá trị thực sự'] },
      { title: 'Vị trí tuyển dụng', paragraphs: ['Datum dẫn đến trang vị trí tuyển dụng để theo dõi cơ hội mới.'] },
      { title: 'Trải nghiệm tại Datum', paragraphs: ['Trang đăng hình ảnh nơi làm việc. Danh sách bài viết đang trống khi kiểm tra.'] },
    ],
    source: source('careers'),
  },
  'current-jobs': {
    title: 'Vị trí tuyển dụng',
    lead: 'Trang chính thức đang hiển thị mã giữ chỗ khi được kiểm tra.',
    sections: [{ paragraphs: ['Mở trang nguồn để xem thông tin tuyển dụng cập nhật.'] }],
    source: source('current-jobs'),
  },
  'contact-datum': contact,
  'contact-us': contact,
  'datum-privacy-statement': privacy,
  'privacy-statement': privacy,
  'datum-terms-of-use': terms,
  'terms-of-use': terms,
  'client-perspectives': clientPerspectives,
  'success-story-2': {
    title: 'Câu chuyện thành công',
    sections: [
      { title: 'Dự án ngân hàng nổi bật', bullets: ['Tùy chỉnh nền tảng với 99.9% thời gian vận hành theo công bố của Datum.', 'Một ngân hàng hàng đầu tại Philippines triển khai hơn 30 môi trường được chuẩn hóa.'] },
      { title: 'Những thành công khác', bullets: ['GenAI Sales Dashboard hỗ trợ phân tích bán hàng trong bảo hiểm.', 'Năng lượng mặt trời tối ưu sử dụng pin và bán điện.', 'Kong Gateway trên EKS chuẩn hóa quản lý API.', 'Pipeline NoSQL giúp rút ngắn thời gian đưa dữ liệu vào phân tích.'] },
      { title: 'Đối tác và khách hàng', paragraphs: ['Trang giới thiệu các đối tác công nghệ của Datum và chia sẻ từ Security Bank và BAOVIET Bank.'] },
    ],
    source: source('success-story-2'),
  },
};
