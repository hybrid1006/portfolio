import React from 'react';
import {
    Briefcase, Database, ExternalLink, Mail, MapPin,
    Terminal, Cpu, CheckCircle2, Award, Calendar, Layers
} from 'lucide-react';
import { projects, skills } from './data/resumeData';
import { exportPDF } from './utils/exportPDF';

const App: React.FC = () => {
    const handleDownload = () => {
        // 'portfolio-content' ID를 가진 영역을 PDF로 출력
        exportPDF('portfolio-content', 'Senior_Backend_Portfolio_Hong');
    };
    // 최근 주요 프로젝트와 초기 경력을 분리하여 가독성 높임
    const majorProjects = projects.filter(p => p.id <= 6);
    const earlyProjects = projects.filter(p => p.id > 6);

    return (
        <div id="portfolio-content" className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row font-sans">

            {/* 1. 고정 사이드바 (Personal Branding) */}
            <aside className="w-full md:w-[380px] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-8 md:sticky md:h-screen top-0 flex flex-col justify-between overflow-y-auto">
                <div>
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20">
                        <Terminal size={32} strokeWidth={2.5} />
                    </div>
                    <h1 className="text-3xl font-black tracking-tighter mb-2">조한영</h1>
                    <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mb-8">Senior Backend Engineer</p>

                    <div className="space-y-4 text-slate-500 dark:text-slate-400 text-sm mb-10">
                        <div className="flex items-center gap-3"><Mail size={16} /> <span>hybrid1006@gmail.com</span></div>
                        <div className="flex items-center gap-3"><MapPin size={16} /> <span>Bucheon, South Korea</span></div>
                        {/*<div className="flex items-center gap-3"><Briefcase size={16} /> <span>집현전소프트 차장 (PL)</span></div>*/}
                    </div>

                    {/* 기술 스택 요약 요약 섹션 */}
                    <div className="space-y-6">
                        <h3 className="text-xs uppercase tracking-[0.2em] font-black text-slate-400">Technical Stack</h3>
                        {skills.map((skillGroup) => (
                            <div key={skillGroup.category}>
                                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">{skillGroup.category}</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {skillGroup.items.map(item => (
                                        <span key={item} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[11px] rounded font-medium text-slate-600 dark:text-slate-400">
                      {item}
                    </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-slate-100">
                    <button
                        onClick={handleDownload}
                        className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:scale-[1.02] transition-all flex items-center justify-center gap-2 text-sm shadow-xl"
                    >
                        Download PDF Resume <ExternalLink size={14} />
                    </button>
                </div>
            </aside>

            {/* 2. 메인 콘텐츠 (Experience Timeline) */}
            <main className="flex-1 p-6 md:p-16 lg:p-24 max-w-6xl">

                {/* 핵심 전문성 요약 카드 */}
                <section className="mb-24">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="p-2 bg-blue-600 rounded-lg text-white"><Cpu size={20} /></div>
                        <h2 className="text-2xl font-black tracking-tight">Core Expertise</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:border-blue-200 transition-colors group">
                            <Layers className="text-blue-500 mb-4 group-hover:scale-110 transition-transform" size={28} />
                            <h4 className="text-lg font-bold mb-3">Architecture & PL</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                12년의 SI/SM 경험을 바탕으로 대규모 공공/민간 시스템의 아키텍처 설계 및 5~10인 규모 개발팀의 리딩(PL)을 수행합니다.
                            </p>
                        </div>
                        <div className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:border-emerald-200 transition-colors group">
                            <Database className="text-emerald-500 mb-4 group-hover:scale-110 transition-transform" size={28} />
                            <h4 className="text-lg font-bold mb-3">Performance & GIS</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                데이터 정합성 해결, DB 튜닝, 그리고 GeoServer/OpenLayers를 활용한 전문 GIS 시스템 구축에 강점이 있습니다.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 주요 경력 (최신순) */}
                <section className="mb-24">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="p-2 bg-blue-600 rounded-lg text-white"><Briefcase size={20} /></div>
                        <h2 className="text-2xl font-black tracking-tight">Key Experience</h2>
                    </div>

                    <div className="space-y-16">
                        {majorProjects.map((project) => (
                            <div key={project.id} className="relative group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-2">
                                    <div className="flex items-center gap-3">
                                        <span className="w-8 h-[2px] bg-blue-600 hidden md:block"></span>
                                        <h3 className="text-xl font-black text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 font-mono text-xs font-bold bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full">
                                        <Calendar size={12} /> {project.period}
                                    </div>
                                </div>

                                <div className="md:ml-11 p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all">
                                    <div className="mb-4 flex items-center gap-2">
                                        <Award size={16} className="text-amber-500" />
                                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{project.company}</span>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed font-semibold border-l-4 border-blue-500 pl-4">
                                        {project.summary}
                                    </p>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                                        {project.description.map((desc, i) => (
                                            <div key={i} className="flex items-start gap-3 text-sm text-slate-500 dark:text-slate-400 leading-snug">
                                                <CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" />
                                                <span>{desc}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-50 dark:border-slate-800">
                                        {project.stack.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800/50 text-[10px] font-bold text-slate-500 rounded-md">
                        {tag}
                      </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 초기 경력 요약 (Early Career) */}
                <section>
                    <div className="flex items-center gap-3 mb-10">
                        <div className="p-2 bg-slate-400 rounded-lg text-white"><Calendar size={20} /></div>
                        <h2 className="text-2xl font-black tracking-tight text-slate-400">Early Career (2012-2018)</h2>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {earlyProjects.map((project) => (
                            <div key={project.id} className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between md:items-center gap-4">
                                <div>
                                    <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-1">{project.title}</h4>
                                    <p className="text-xs text-slate-400 font-medium">{project.company} | {project.summary}</p>
                                </div>
                                <div className="text-xs font-mono text-slate-400 shrink-0">{project.period}</div>
                            </div>
                        ))}
                    </div>
                </section>

            </main>
        </div>
    );
};

export default App;