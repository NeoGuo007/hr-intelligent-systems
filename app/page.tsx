"use client";

import { useState } from "react";

type Language = "zh" | "en";
type CopyPair = { zh: string; en: string };

const copy = {
  zh: {
    nav: ["产品体系", "行业应用", "智驭平台", "交付方法", "关于宇融"],
    title: "让现场作业，连接空中与地面。",
    lead: "宇融面向行业客户提供方案设计、硬件适配、平台接入与现场交付，覆盖四足机器人与无人机管理平台。",
    primary: "探索产品体系",
    secondary: "预约项目沟通",
    pairTitle: "空中看全局，地面到细处。",
    pairLead: "无人机获取大范围现场信息，机器人执行近距巡检与移动感知。宇融围绕同一任务组织设备、数据与交付流程。",
    pairRobot: "地面：复杂地形机动与近距感知",
    pairDrone: "空中：无人机巡查与全域观察",
    visualDemo: "场景示意",
    productsTitle: "按任务和工况，选择合适的平台。",
    productsLead: "宇融与璇玑动力开展机器人产品合作，为行业客户提供设备选型、载荷适配、系统集成与现场交付。",
    payloadTitle: "为现场任务配置感知与作业载荷。",
    payloadLead: "宇融提供载荷选型、机械安装、电气接入与系统联调。",
    payloads: [
      { title: "可见光与热成像", body: "采集设备图像和热成像数据，用于状态观察与温度异常排查。" },
      { title: "气体与环境监测", body: "集成气体检测和环境传感模块，采集现场气体浓度与环境数据。" },
      { title: "消防与应急载荷", body: "提供消防水炮上装集成、供水连接与现场联调。" },
      { title: "通信、喊话与照明", body: "集成通信设备、喊话器和照明组件，用于现场广播与夜间作业。" },
    ],
    platformTitle: "让飞行任务有规划、有记录、可复盘。",
    platformLead: "智驭无人机管理平台统一管理多机场、多无人机，提供航线规划、任务调度、远程监看和数据归档。",
    platformFeatures: [
      { title: "航线规划", body: "按巡查范围、任务点位和起降点规划航线。" },
      { title: "任务调度", body: "统一查看机场、无人机与任务状态，管理任务执行和作业记录。" },
      { title: "远程监看", body: "远程查看飞行状态和现场画面。" },
      { title: "数据管理", body: "归档作业影像和任务记录，便于复核与报告整理。" },
    ],
    solutionsTitle: "从现场任务出发，定义设备与验收。",
    solutionsLead: "围绕园区、电力、应急消防和公共安全场景，明确任务边界、设备配置、数据回传和验收重点。",
    applications: [
      {
        title: "园区与工厂巡检巡逻",
        image: "/images/scene-campus.webp",
        alt: "工业设备区的轮足机器人",
        mission: "设备与仪表检查、温度异常排查、环境监测和夜间巡逻。",
        setup: "SW01 / T01 + 双光云台、气体或环境传感器 + 任务平台",
        accept: "路线与点位覆盖、数据完整性、异常复核和告警闭环。",
      },
      {
        title: "站房与变电设备巡检",
        image: "/images/scene-power.webp",
        alt: "变电设备区的轮足机器人",
        mission: "观察表计与设备状态，采集红外测温和环境数据。",
        setup: "SW01 / T01 + 可见光、热成像或环境检测载荷",
        accept: "目标点位、测量工况、漏检项、报告字段和平台接口。",
      },
      {
        title: "消防先遣侦察与任务支援",
        image: "/images/scene-fire.webp",
        alt: "低照度工业环境中的轮足机器人",
        mission: "采集现场影像和环境数据，支持消防人员研判和物资转运。",
        setup: "轮足机器人 + 视觉、环境监测与通信载荷",
        accept: "通信链路、现场通行、载荷运行和人员安全边界。",
      },
      {
        title: "公共安全巡防、侦察与信息回传",
        image: null,
        alt: "公共安全任务方向示意",
        mission: "开展移动巡查、现场观察与图像回传。",
        setup: "SW01 / T01 + 感知、通信与警示载荷",
        accept: "任务范围、使用权限、数据留存、现场流程和适用法规。",
      },
    ],
    deliveryTitle: "把项目拆成可验证的交付路径。",
    deliveryLead: "先把任务、接口和验收条件说清楚，再进入设备配置与现场部署。",
    delivery: [
      ["01", "现场定义", "确认作业对象、环境约束、通信条件与成功标准。"],
      ["02", "方案与选型", "匹配机器人、无人机、载荷、平台和接口范围。"],
      ["03", "集成验证", "完成机械、电气、通信与软件联调，验证关键工况。"],
      ["04", "部署试运行", "配置地图、航线、任务与人员流程，跟踪问题闭环。"],
      ["05", "验收与培训", "按约定指标验收，交付操作培训、记录与运维边界。"],
    ] as [string, string, string][],
    aboutTitle: "让技术，交付到现场。",
    aboutBody: "江苏宇融空间智能技术有限公司专注特种四足机器人与无人机管理平台，融合空间感知和智能控制，面向电力巡检、应急救援、警务安防与园区等场景提供方案设计、设备集成和项目交付。",
    aboutProof: "从需求判断、技术统筹到项目执行与验收，把复杂系统转化为客户看得懂、现场用得上、结果可复核的方案。",
    contactTitle: "从现场问题开始沟通。",
    contactLead: "提供场景、任务目标、现有设备和验收要求，我们将共同梳理技术路线与交付范围。",
    emailLabel: "商务邮箱",
    phoneLabel: "联系电话",
    addressLabel: "公司地址",
    legal: "隐私与法律说明",
    copyright: "© 2026 江苏宇融空间智能技术有限公司",
    footer: "宇融智能 · 四足机器人与无人机行业解决方案",
  },
  en: {
    nav: ["Systems", "Applications", "UAV Platform", "Delivery", "About YURONG"],
    title: "Connect field operations across air and ground.",
    lead: "YURONG supports industry customers with solution design, hardware integration, platform deployment and field delivery across quadruped robots and UAV management.",
    primary: "Explore the systems",
    secondary: "Discuss a project",
    pairTitle: "Aerial overview. Ground-level detail.",
    pairLead: "UAVs gather a broad view while robots handle close-range inspection and mobile sensing. YURONG connects equipment, data and delivery around one mission.",
    pairRobot: "Ground: mobility and close-range sensing",
    pairDrone: "Air: aerial inspection and site overview",
    visualDemo: "Illustrative scene",
    productsTitle: "Choose the platform for the mission and conditions.",
    productsLead: "YURONG works with Astrall Dynamics to provide robot selection, payload adaptation, system integration and field delivery.",
    payloadTitle: "Equip robots for sensing and field operations.",
    payloadLead: "YURONG provides payload selection, mechanical installation, electrical integration and commissioning.",
    payloads: [
      { title: "Optical and thermal sensing", body: "Collect visible-light and thermal imagery for equipment inspection and temperature checks." },
      { title: "Gas and environmental sensing", body: "Integrate gas detection and environmental sensors to collect on-site readings." },
      { title: "Fire and emergency payloads", body: "Integrate firefighting water monitors, connect the water supply and commission the system on site." },
      { title: "Communications, loudspeakers and lighting", body: "Integrate communications equipment, loudspeakers and lights for on-site announcements and night operations." },
    ],
    platformTitle: "Plan, record and review flight missions.",
    platformLead: "The ZHIYU UAV management platform brings multiple docks and aircraft together for route planning, task scheduling, remote monitoring and data archiving.",
    platformFeatures: [
      { title: "Route planning", body: "Plan routes around inspection areas, mission waypoints and takeoff and landing locations." },
      { title: "Task scheduling", body: "View dock, aircraft and mission status and manage execution records." },
      { title: "Remote monitoring", body: "View flight status and live imagery remotely." },
      { title: "Data management", body: "Archive imagery and mission records for review and reporting." },
    ],
    solutionsTitle: "Start with the field task. Define the system and acceptance.",
    solutionsLead: "For campuses, power, emergency response and public safety, define mission limits, configuration, data flow and acceptance priorities.",
    applications: [
      {
        title: "Campus and factory inspection and patrol",
        image: "/images/scene-campus.webp",
        alt: "Wheeled quadruped at an industrial site",
        mission: "Equipment and meter checks, thermal anomalies, environmental sensing and night patrol.",
        setup: "SW01 / T01 + optical/thermal, gas or environmental payloads + mission platform",
        accept: "Route and waypoint coverage, data completeness, alert review and closure.",
      },
      {
        title: "Substation and equipment inspection",
        image: "/images/scene-power.webp",
        alt: "Wheeled quadruped beside substation equipment",
        mission: "Observe equipment and meters, and collect thermal and environmental readings.",
        setup: "SW01 / T01 + optical, thermal or environmental payloads",
        accept: "Targets, measurement conditions, omissions, report fields and platform interfaces.",
      },
      {
        title: "Fire response reconnaissance and support",
        image: "/images/scene-fire.webp",
        alt: "Wheeled quadruped in a low-light industrial environment",
        mission: "Collect imagery and environmental data to support firefighters with site assessment and supply transport.",
        setup: "Wheeled quadruped with imaging, environmental monitoring and communications payloads",
        accept: "Communications, mobility, payload operation and personnel-safety boundaries.",
      },
      {
        title: "Public safety patrol, reconnaissance and reporting",
        image: null,
        alt: "Illustrative public-safety mission card",
        mission: "Conduct mobile patrols, observe the site and transmit imagery.",
        setup: "SW01 / T01 + sensing, communications and warning payloads",
        accept: "Mission scope, authorization, data retention, field procedures and regulations.",
      },
    ],
    deliveryTitle: "Turn the project into a verifiable delivery path.",
    deliveryLead: "Define the mission, interfaces and acceptance criteria before configuration and deployment.",
    delivery: [
      ["01", "Define the site", "Confirm tasks, environmental limits, communications and success criteria."],
      ["02", "Design and select", "Match the robot, UAV, payloads, platform and interface scope."],
      ["03", "Integrate and validate", "Commission mechanical, electrical, communication and software interfaces."],
      ["04", "Deploy and trial", "Configure maps, routes, missions and team workflows; close issues."],
      ["05", "Accept and train", "Verify agreed metrics and hand over training, records and service boundaries."],
    ] as [string, string, string][],
    aboutTitle: "Deliver technology to the field.",
    aboutBody: "YURONG focuses on specialist quadruped robot systems and UAV management. Combining spatial perception with intelligent control, it serves power inspection, emergency response, public safety and campus operations through solution design, system integration and project delivery.",
    aboutProof: "From requirements and technical coordination to execution and acceptance, we make complex systems clear to customers, usable in the field and verifiable by results.",
    contactTitle: "Start with the field problem.",
    contactLead: "Share the site, mission, existing equipment and acceptance criteria to scope the technical path and delivery.",
    emailLabel: "Business email",
    phoneLabel: "Phone",
    addressLabel: "Address",
    legal: "Privacy & legal",
    copyright: "© 2026 江苏宇融空间智能技术有限公司",
    footer: "YURONG · QUADRUPED ROBOTS & UAV SOLUTIONS",
  },
} as const;

const products = [
  {
    model: "Hypertron-T01",
    summary: {
      zh: "重载轮足机器人，用于复杂地形通行、物资运输和载荷集成。",
      en: "A heavy-duty wheeled quadruped for rough terrain, material transport and payload integration.",
    },
    image: "/images/t01-product.webp",
    alt: { zh: "璇玑动力 Hypertron-T01 轮足机器人户外实拍", en: "Astrall Dynamics Hypertron-T01 wheeled quadruped in an outdoor photo" },
    specs: [
      { label: { zh: "全地形运动负载", en: "All-terrain moving payload" }, value: "80 kg" },
      { label: { zh: "最大站立负载", en: "Maximum standing load" }, value: "200 kg" },
      { label: { zh: "整机防尘防水等级", en: "Ingress protection" }, value: "IP67" },
    ],
  },
  {
    model: "Hypertron-SW01",
    summary: {
      zh: "中型轮足机器人，用于园区巡查、电力巡检与公共安全巡防。",
      en: "A mid-size wheeled quadruped for campus patrol, power inspections and public safety operations.",
    },
    image: "/images/sw01-product.webp",
    alt: { zh: "璇玑动力 Hypertron-SW01 搭载双光云台的工业场景实拍", en: "Astrall Dynamics Hypertron-SW01 with a gimbal in an industrial scene" },
    specs: [
      { label: { zh: "全地形运动负载", en: "All-terrain moving payload" }, value: "40 kg" },
      { label: { zh: "平整地面持续行走负载", en: "Continuous level-ground payload" }, value: "50 kg" },
      { label: { zh: "最大站立负载", en: "Maximum standing load" }, value: "120 kg" },
      { label: { zh: "整机防尘防水等级", en: "Ingress protection" }, value: "IP67" },
    ],
  },
];

const payloadImages = [
  { src: "/images/payload-dual-camera.webp", alt: { zh: "搭载双光云台的 SW01 机器人正面", en: "Front view of SW01 with a dual-spectrum camera gimbal" } },
  { src: "/images/payload-gas-monitor.webp", alt: { zh: "六合一气体监测模块", en: "Six-in-one gas monitoring module" } },
  { src: "/images/payload-fire-monitor.webp", alt: { zh: "T01 机器人搭载消防水炮", en: "T01 robot fitted with a firefighting water monitor" } },
  { src: "/images/payload-speaker.webp", alt: { zh: "S600L 多合一喊话器与照明单元", en: "S600L integrated loudspeaker and lighting unit" } },
];

const platformFeatureNumbers = ["01", "02", "03", "04"] as const;

function text(value: CopyPair, language: Language) {
  return value[language];
}

function SectionHeading({ title, lead, light = false }: { title: string; lead?: string; light?: boolean }) {
  return (
    <div className={"section-heading" + (light ? " section-heading-light" : "")}>
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = copy[language];
  const sectionIds = ["products", "applications", "platform", "delivery", "about"];

  return (
    <main lang={language === "zh" ? "zh-CN" : "en"}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={language === "zh" ? "宇融智能首页" : "YURONG home"}>
          <span className="brand-mark">YR</span>
          <span className="brand-copy"><strong>宇融智能</strong><small>YURONG</small></span>
        </a>
        <nav className="site-nav" aria-label={language === "zh" ? "主导航" : "Main navigation"}>
          {t.nav.map((item, index) => <a key={item} href={"#" + sectionIds[index]}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <button aria-pressed={language === "zh"} onClick={() => setLanguage("zh")} type="button">中</button>
            <span aria-hidden="true">/</span>
            <button aria-pressed={language === "en"} onClick={() => setLanguage("en")} type="button">EN</button>
          </div>
          <a className="header-cta" href="#contact">{language === "zh" ? "预约演示" : "Request a demo"}</a>
        </div>
      </header>

      <section className="hero" id="top">
        <img className="hero-image" src="/images/t01-terrain.webp" alt={language === "zh" ? "璇玑动力轮足机器人在户外岩面通行的实拍" : "Astrall Dynamics wheeled quadruped crossing outdoor terrain"} />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>{t.title}</h1>
          <p className="hero-lead">{t.lead}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#products">{t.primary}<span aria-hidden="true">↘</span></a>
            <a className="text-link text-link-light" href="#contact">{t.secondary}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="air-ground section-shell">
        <SectionHeading title={t.pairTitle} lead={t.pairLead} />
        <div className="air-ground-grid">
          <figure>
            <img src="/images/t01-terrain.webp" alt={language === "zh" ? "机器人在户外复杂地形通行" : "Robot moving over outdoor terrain"} loading="lazy" />
            <figcaption>{t.pairRobot}</figcaption>
          </figure>
          <figure>
            <img src="/images/drone-campus.jpg" alt={language === "zh" ? "无人机巡查变电站的场景示意图" : "Illustrative UAV inspection scene at a substation"} loading="lazy" />
            <figcaption>{t.pairDrone}<span>{t.visualDemo}</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="section-shell">
          <SectionHeading title={t.productsTitle} lead={t.productsLead} />
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.model}>
                <div className="product-image">
                  <img src={product.image} alt={text(product.alt, language)} loading="lazy" />
                </div>
                <div className="product-copy">
                  <h3>{product.model}</h3>
                  <p className="product-summary">{text(product.summary, language)}</p>
                  <dl className="product-specs">
                    {product.specs.map((spec) => (
                      <div key={text(spec.label, language)}>
                        <dt>{text(spec.label, language)}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="payload-section section-shell">
        <SectionHeading title={t.payloadTitle} lead={t.payloadLead} />
        <div className="payload-grid">
          {t.payloads.map((item, index) => (
            <article className="payload-card" key={item.title}>
              <img src={payloadImages[index].src} alt={text(payloadImages[index].alt, language)} loading="lazy" />
              <div className="payload-copy">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="platform-section" id="platform">
        <div className="section-shell">
          <SectionHeading title={t.platformTitle} lead={t.platformLead} light />
          <div className="platform-visual">
            <img src="/images/platform-overview.webp" alt={language === "zh" ? "宇融智驭无人机管理平台界面" : "YURONG ZHIYU UAV management platform interface"} loading="lazy" />
          </div>
          <div className="platform-grid">
            {platformFeatureNumbers.map((number, index) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{t.platformFeatures[index].title}</h3>
                <p>{t.platformFeatures[index].body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solutions-section section-shell" id="applications">
        <SectionHeading title={t.solutionsTitle} lead={t.solutionsLead} />
        <div className="solutions-grid">
          {t.applications.map((item, index) => (
            <article className={"solution-card" + (item.image ? "" : " solution-card-plain")} key={item.title}>
              {item.image ? (
                <div className="solution-image">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
              ) : (
                <div className="solution-image solution-image-plain">
                  <strong>{language === "zh" ? "任务边界先行" : "Define the mission first"}</strong>
                </div>
              )}
              <div className="solution-copy">
                <h3>{item.title}</h3>
                <dl>
                  <div><dt>{language === "zh" ? "任务" : "Mission"}</dt><dd>{item.mission}</dd></div>
                  <div><dt>{language === "zh" ? "配置" : "System"}</dt><dd>{item.setup}</dd></div>
                  <div><dt>{language === "zh" ? "验收" : "Acceptance"}</dt><dd>{item.accept}</dd></div>
                </dl>
              </div>
              <span className="solution-index">0{index + 1}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="delivery-section" id="delivery">
        <div className="section-shell">
          <SectionHeading title={t.deliveryTitle} lead={t.deliveryLead} />
          <ol className="delivery-grid">
            {t.delivery.map(([number, title, body]) => (
              <li key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-contact" id="about">
        <div className="about-copy">
          <div className="section-shell">
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutBody}</p>
            <p>{t.aboutProof}</p>
          </div>
        </div>
        <div className="contact-panel" id="contact">
          <div className="section-shell">
            <h2>{t.contactTitle}</h2>
            <p className="contact-lead">{t.contactLead}</p>
            <div className="contact-grid">
              <a href="mailto:YRspace@yr-space.cn"><span>{t.emailLabel}</span><strong>YRspace@yr-space.cn</strong><small>{language === "zh" ? "发送邮件" : "Send an email"} ↗</small></a>
              <a href="tel:+8613002518892"><span>{t.phoneLabel}</span><strong>130 0251 8892<br />133 0515 2959</strong><small>{language === "zh" ? "拨打电话" : "Call YURONG"} ↗</small></a>
              <div className="contact-address"><span>{t.addressLabel}</span><strong>{language === "zh" ? "江苏省南京市栖霞区元化路 8 号南大科学园创新创业园二期 9 号楼 202A、202B 室" : "Rooms 202A and 202B, Building 9, Phase II, Nanjing University Science Park, No. 8 Yuanhua Road, Qixia District, Nanjing, Jiangsu"}</strong></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><strong>宇融智能</strong><span>{t.footer}</span></div>
        <div className="footer-meta"><span>{t.copyright}</span><a href="/privacy">{t.legal}</a><span>苏ICP备2025226404号</span></div>
      </footer>
    </main>
  );
}
