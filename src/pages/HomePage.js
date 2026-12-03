// src/pages/HomePage.js
// 全内容を1ページに並べる。内容は data.js、色は theme.js で管理する。
import React from 'react';
import { FileText, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGooglescholar } from 'react-icons/si';

import Globe from '../components/Globe';
import profileImage from '../assets/profile/me.png';
import flareLogo from '../assets/logo/flaretracker.png';
import labLogo from '../assets/logo/lab_logo.svg';
import { c } from '../theme';
import {
  profile, me, education, publications, projects, tools,
  experience, awards, skills, service, extras,
} from '../data';

// data.js の logo の名前と画像ファイルの対応
const logos = { flaretracker: flareLogo, lab: labLogo };

// セクション見出し（小さめの大文字と細い線だけにする）
function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-16 py-8" style={{ borderTop: `1px solid ${c.line}` }}>
      <h2 className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: c.accent }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

// 左に内容、右に期間を置く1行の項目
function Row({ main, sub, right }) {
  return (
    <li className="flex justify-between gap-4">
      <div>
        <span style={{ color: c.text }}>{main}</span>
        {sub && <span className="block text-sm" style={{ color: c.sub }}>{sub}</span>}
      </div>
      {right && <span className="text-sm whitespace-nowrap" style={{ color: c.sub }}>{right}</span>}
    </li>
  );
}

// 著者リストの中の自分の名前を太字にする
function Authors({ text }) {
  const parts = text.split(me);
  return parts.map((p, i) => (
    <React.Fragment key={i}>
      {p}
      {i < parts.length - 1 && <strong style={{ color: c.text }}>{me}</strong>}
    </React.Fragment>
  ));
}

function IconLink({ href, label, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
       className="opacity-80 hover:opacity-100 transition-opacity" style={{ color: c.text }}>
      {children}
    </a>
  );
}

function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-5">
      {/* ヒーロー：左に名前とリンク、右に地球儀 */}
      <section id="top" className="pt-20 pb-6 flex flex-col-reverse md:flex-row items-center gap-6">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: c.text }}>{profile.name}</h1>
          <p style={{ color: c.sub }}>{profile.title}</p>
          <p className="mb-5" style={{ color: c.sub }}>{profile.affiliation}</p>
          <div className="flex items-center justify-center md:justify-start gap-5 text-2xl">
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1 text-sm font-semibold px-3 py-1.5 rounded-md"
               style={{ backgroundColor: c.accent, color: c.bg }}>
              <FileText size={16} /> CV
            </a>
            <IconLink href={profile.links.scholar} label="Google Scholar"><SiGooglescholar /></IconLink>
            <IconLink href={profile.links.github} label="GitHub"><FaGithub /></IconLink>
            <IconLink href={profile.links.linkedin} label="LinkedIn"><FaLinkedin /></IconLink>
          </div>
        </div>
        <div className="w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
          <Globe />
        </div>
      </section>

      <Section id="about" title="About">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <img src={profileImage} alt="Ryota Yagi" className="w-28 h-28 rounded-full object-cover flex-shrink-0" />
          <div>
            <p className="leading-relaxed mb-4" style={{ color: c.text }}>{profile.bio}</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded" style={{ border: `1px solid ${c.line}`, color: c.sub }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 公開中のサイト。ロゴ付きで目立たせる */}
      <Section id="projects-live" title="Live Viewer & Project Page">
        <div className="space-y-3">
          {tools.map((t) => (
            <div key={t.name} className="flex flex-col sm:flex-row items-center gap-5 p-5 rounded-lg"
                 style={{ border: `1px solid ${c.line}` }}>
              <img src={logos[t.logo]} alt={`${t.name} logo`} className="w-14 h-14 object-contain flex-shrink-0" />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-semibold" style={{ color: c.text }}>{t.name}</h3>
                <p className="text-sm" style={{ color: c.sub }}>{t.desc}</p>
              </div>
              <a href={t.url} target="_blank" rel="noopener noreferrer"
                 className="text-sm font-semibold px-4 py-2 rounded-md whitespace-nowrap w-28 text-center"
                 style={{ backgroundColor: c.fire, color: c.bg }}>
                {t.button}
              </a>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <ul className="space-y-3">
          {education.map((e) => <Row key={e.degree} main={e.degree} sub={`${e.school} · ${e.note}`} right={e.period} />)}
        </ul>
      </Section>

      <Section id="publications" title="Publications">
        <div className="space-y-6">
          {publications.map((g) => (
            <div key={g.group}>
              <h3 className="text-sm font-semibold mb-2" style={{ color: c.text }}>{g.group}</h3>
              <ul className="space-y-4">
                {g.items.map((p, i) => (
                  <li key={p.title + p.venue} className="flex gap-3 text-sm leading-relaxed" style={{ color: c.sub }}>
                    {/* 番号は左の列に固定幅で置き、本文の頭をそろえる */}
                    <span className="w-9 flex-shrink-0 font-semibold pt-0.5" style={{ color: c.accent }}>
                      [{g.prefix}{i + 1}]
                    </span>
                    <div>
                      <span className="block text-base" style={{ color: c.text }}>{p.title}</span>
                      <Authors text={p.authors} />
                      <span className="block">
                        <em>{p.venue}</em>{p.year ? `, ${p.year}` : ''}{p.tag ? ` (${p.tag})` : ''}
                        {p.links.map((l) => (
                          <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer"
                             className="ml-2 hover:underline" style={{ color: c.link }}>[{l.name}]</a>
                        ))}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="research" title="Research Projects">
        <ul className="space-y-3">
          {projects.map((p) => (
            <Row key={p.name}
                 main={<>{p.name}{p.active && <span className="ml-2 text-xs" style={{ color: c.fire }}>● Active</span>}</>}
                 sub={p.desc} />
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="space-y-3">
          {experience.map((e) => <Row key={e.org} main={e.org} sub={e.role} right={e.period} />)}
        </ul>
      </Section>

      <Section id="awards" title="Awards & Grants">
        <ul className="space-y-2">
          {awards.map((a) => <Row key={a.name} main={a.name} right={a.period} />)}
        </ul>
      </Section>

      <Section id="skills" title="Skills & Service">
        <dl className="grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
          {skills.map((s) => (
            <React.Fragment key={s.label}>
              <dt style={{ color: c.sub }}>{s.label}</dt>
              <dd style={{ color: c.text }}>{s.items}</dd>
            </React.Fragment>
          ))}
          <dt style={{ color: c.sub }}>Service</dt>
          <dd style={{ color: c.text }}>{service}</dd>
        </dl>
      </Section>

      <Section id="other" title="Other">
        <ul className="space-y-3">
          {extras.map((x) => (
            <Row key={x.name}
                 main={<a href={x.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{x.name}</a>}
                 sub={x.desc} />
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <p className="flex items-center gap-2" style={{ color: c.text }}>
          <Mail size={16} style={{ color: c.accent }} /> {profile.email}
        </p>
      </Section>
    </div>
  );
}

export default HomePage;
