// src/data.js
// サイトに載せる内容はすべてここにまとめる。更新はこのファイルだけ直せばよい。

export const profile = {
  name: 'Ryota Yagi',
  title: 'Ph.D. Student in Computer Science and Engineering',
  affiliation: 'University of Nevada, Reno',
  bio: 'I develop deep learning methods that turn coarse satellite imagery into detailed, near-real-time wildfire maps. My work combines computer vision, super-resolution, and remote sensing.',
  interests: ['Wildfire monitoring', 'Super-resolution', 'Satellite remote sensing', 'Computer vision'],
  // CVは public/CV_Yagi_Ryota.pdf を差し替えれば更新される
  cvUrl: `${process.env.PUBLIC_URL}/CV_Yagi_Ryota.pdf`,
  email: 'ryotayagi.ry.8877 [at] gmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=MygjhWsAAAAJ&hl=en',
    github: 'https://github.com/levunn',
    linkedin: 'https://www.linkedin.com/in/ryota-yagi-5824a4242/',
  },
};

export const education = [
  { school: 'University of Nevada, Reno', degree: 'Ph.D., Computer Science and Engineering', period: '2024 – Present', note: 'Advisor: Prof. George Bebis' },
  { school: 'The University of Tokyo', degree: 'M.Eng., Aeronautics and Astronautics', period: '2022 – 2024', note: 'Ground image localization using aerial images' },
  { school: 'The University of Tokyo', degree: 'B.Eng., Aeronautics and Astronautics', period: '2018 – 2022', note: 'Misalignment estimation of satellite images' },
];

// 著者リストの中で自分の名前を太字にするため、me に一致する文字列を指定する
export const me = 'R. Yagi';

// links は無い場合は空配列のままでよい
export const publications = [
  {
    group: 'Journal Articles',
    prefix: 'J',
    items: [
      { authors: 'R. Yagi, M. Badhan, M. Bavandpour, K. Shamsaei, D. Or, G. Bebis, N. P. Lareau, Q. Huang, H. Ebrahimian', title: 'Near-Real-Time Wildfire Segmentation and Brightness Temperature Estimation from Geostationary Satellite Imagery Using Deep Learning', venue: 'Fire, 9(10), 445', year: 2026, links: [{ name: 'DOI', url: 'https://doi.org/10.3390/fire9100445' }] },
      { authors: 'K. Baba, S. Kodera, R. Yagi, J. Takahashi, R. Kishikawa, J. Ishida, N. Takeda', title: 'JRadiEvo: A Japanese Radiology Report Generation Model Enhanced by Evolutionary Optimization of Model Merging', venue: 'Artificial Intelligence in Medicine, 180, 103482', year: 2026, links: [{ name: 'DOI', url: 'https://doi.org/10.1016/j.artmed.2026.103482' }, { name: 'Code', url: 'https://github.com/kAIto47802/JRadiEvo' }] },
    ],
  },
  {
    group: 'Conference & Workshop Papers',
    prefix: 'C',
    items: [
      { authors: 'R. Yagi, G. Bebis, D. Or, H. Ebrahimian', title: 'Joint GOES-to-VIIRS Super-Resolution and Fire Segmentation for Near-Real-Time Wildfire Monitoring', venue: 'ICFFR', year: 2026, tag: 'Oral', links: [] },
      { authors: 'K. Baba, R. Yagi, J. Takahashi, R. Kishikawa, S. Kodera', title: 'JRadiEvo: A Japanese Radiology Report Generation Model Enhanced by Evolutionary Optimization of Model Merging', venue: 'NeurIPS Workshop AIM-FM', year: 2024, tag: 'Poster', links: [{ name: 'arXiv', url: 'https://arxiv.org/abs/2411.09933' }] },
      { authors: 'R. Yagi, T. Yairi, A. Iwasaki', title: 'Navigating the Metaverse: UAV-Based Cross-View Geo-Localization in Virtual Worlds', venue: 'ACM MM Workshop on UAVs in Multimedia', year: 2023, tag: 'Poster', links: [
        { name: 'PDF', url: 'https://drive.google.com/file/d/1GijV34yzRG1Bh5QJtqeJQTO6pbp7oLxq/view?usp=sharing' },
        { name: 'Poster', url: 'https://drive.google.com/file/d/1CzpjxPHG4je72JDMSv2g5-IQo6eu5UyU/view?usp=sharing' },
      ] },
      { authors: 'R. Yagi, A. Iwasaki', title: 'Lightweight CNN for Cross-View Geo-Localization Using Aerial Image', venue: 'IGARSS', year: 2023, tag: 'Poster', links: [
        { name: 'PDF', url: 'https://drive.google.com/file/d/1GlqDKwmE3sEB8K5jt5iTXsQLX4R7Rgnm/view?usp=sharing' },
        { name: 'Poster', url: 'https://drive.google.com/file/d/1z8gtEG2gEV0I2wOaCx8wDCCWe6KQKsP3/view?usp=sharing' },
      ] },
    ],
  },
  {
    group: 'Manuscripts in Preparation',
    prefix: 'M',
    items: [
      { authors: 'R. Yagi, G. Bebis, H. Ebrahimian', title: 'Minute-Scale Reconstruction of Historical Wildfire Progression via Scene-Level Super-Resolution of Geostationary Imagery', venue: 'In preparation', links: [] },
    ],
  },
  {
    group: 'Preprints',
    prefix: 'P',
    items: [
      { authors: 'R. Yagi', title: 'Extending Dataset Pruning to Object Detection: A Variance-based Approach', venue: 'arXiv', year: 2025, links: [{ name: 'arXiv', url: 'https://arxiv.org/abs/2505.17245' }] },
    ],
  },
  {
    group: 'Oral Presentations',
    prefix: 'O',
    items: [
      { authors: 'R. Yagi, G. Bebis, H. Ebrahimian', title: 'Recovering Fine Scale Fire Detail from Coarse Geostationary Observations Using Deep Learning', venue: 'AGU Fall Meeting', year: 2026, links: [] },
      { authors: 'R. Yagi, M. Bavandpour, G. Bebis, D. Or, H. Ebrahimian', title: 'Near-Real-Time Monitoring of WUI Fires Using Super-Resolved GOES Imagery', venue: 'SFPE WUI Fire Engineering Summit', year: 2026, links: [] },
      { authors: 'R. Yagi, A. Iwasaki', title: 'Fault Displacement Estimation from Satellite Imagery', venue: 'ISRS', year: 2022, links: [{ name: 'PDF', url: 'https://drive.google.com/file/d/1mBeVT2yXlPOhVOeIrh_xInoib01DDjeB/view?usp=sharing' }] },
    ],
  },
];

// 研究で公開しているサイト（ロゴは src/assets/logo/ に置く）
export const tools = [
  {
    name: 'Flare Tracker',
    desc: 'Live map of super-resolved GOES imagery and predicted fire masks, with time-series playback for recent fires.',
    url: 'https://flaretracker.engr.unr.edu/',
    logo: 'flaretracker',
    button: 'Open viewer',
  },
  {
    name: 'Wildfire Near-Real-Time Monitoring Project',
    desc: 'Project page with an overview of the method and related publications.',
    url: 'https://levunn.github.io/wildfire-monitoring-webpage/',
    logo: 'lab',
    button: 'Visit page',
  },
];

// 研究プロジェクトは1行ずつ
export const projects = [
  { name: 'Wildfire monitoring from geostationary satellites', desc: 'Super-resolving GOES imagery to map fire boundaries every few minutes.', active: true },
  { name: 'Dataset pruning for object detection', desc: 'Extending pruning metrics from classification to detection.' },
  { name: 'Dataset distillation with diffusion models', desc: 'Compressing datasets into a few synthetic images using Stable Diffusion.' },
  { name: 'JRadiEvo', desc: 'Japanese radiology report generation from only 50 training samples.' },
  { name: 'Cross-view geo-localization', desc: 'Locating ground and UAV images by matching them to aerial views.' },
  { name: 'Visual navigation for UAVs', desc: 'Reinforcement learning rewards for simulated UAV navigation.' },
  { name: 'Hyperspectral analysis with HISUI', desc: 'CO2 simulation with MODTRAN and canopy nitrogen estimation.' },
  { name: 'Land cover classification', desc: 'Random forest on Google Earth Engine that outperformed Dynamic World.' },
];

export const experience = [
  { org: 'HELIOS', role: 'AI Advisor (volunteer)', period: '2024 – Present' },
  { org: 'Kodera Lab, The University of Tokyo', role: 'AI Engineer, medical LLM development', period: '2024' },
  { org: 'Washington University in St. Louis', role: 'Research Intern with Prof. Nathan Jacobs', period: '2023' },
  { org: 'Mitsui & Co., Ltd.', role: 'Part-time R&D Engineer, satellite image analysis', period: '2023' },
  { org: 'NEC Visual Intelligence Research Laboratories', role: 'Research Intern, aerial-to-street image GAN', period: '2022' },
];

export const awards = [
  { name: 'JASSO Scholarship for Study Abroad', period: '2026 – Present' },
  { name: 'Graduate Assistantship, University of Nevada, Reno', period: '2024 – Present' },
  { name: 'Heiwa Nakajima Scholarship', period: '2024 – 2026' },
  { name: 'Research Assistantship, Spring-GX, The University of Tokyo', period: '2024' },
  { name: 'Travel Grants: SFPE WUI Summit, UNR GSA, Google, UTokyo', period: '2018 – 2026' },
];

export const skills = [
  { label: 'Programming', items: 'Python, C/C++, MATLAB, JavaScript' },
  { label: 'ML / HPC', items: 'PyTorch, PyTorch Lightning, Docker, Linux, NCAR Derecho' },
  { label: 'Remote Sensing', items: 'GOES, VIIRS, MODIS, Landsat, Sentinel, QGIS, Google Earth Engine' },
  { label: 'Languages', items: 'Japanese (native), English, Chinese (HSK 4)' },
];

export const service = 'Reviewer for Reliability Engineering & System Safety, Fire, and the ACM MM UAVM Workshop';

export const extras = [
  { name: 'International Historic Car Rally Project', desc: 'PR and logistics, raised over $20,000 in sponsorship.', url: 'https://teamisshin.com/' },
  { name: 'Matsushita Lab Technical Staff', desc: 'Website and online Japanese test development.', url: 'http://www17408ui.sakura.ne.jp/tatsum/profile.html' },
  { name: 'ISS Tracker', desc: 'Real-time satellite tracking demo.', url: 'https://levunn.github.io/homepage/iss-tracker/index.html' },
];
