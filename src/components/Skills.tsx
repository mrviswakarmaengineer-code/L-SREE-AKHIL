import React, { useState } from 'react';
import { Cpu, Smartphone, Shield, Zap, Layers, Binary, Code2, Compass } from 'lucide-react';

interface SkillItem {
  id: string;
  name: string;
  category: 'hardware' | 'software' | 'other';
  icon: React.ReactNode;
  level: string;
  description: string;
  specs: string[];
  appliedIn: string;
}

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hardware' | 'software' | 'other'>('all');
  const [activeSkillId, setActiveSkillId] = useState<string>('arduino');

  const skillsData: SkillItem[] = [
    {
      id: 'arduino',
      name: 'Arduino Microcontrollers',
      category: 'hardware',
      icon: <Cpu className="w-5 h-5 text-cyan-400" />,
      level: 'Advanced Maker',
      description: 'C/C++ firmware programming for Arduino Uno, Nano, and ATmega boards. Interfacing digital GPIO, analog ADC, and PWM motor modulation.',
      specs: ['I2C / SPI / UART Serial', 'PWM Motor Speed Regulation', 'Interrupt Handlers', '5V / 3.3V Power Distribution'],
      appliedIn: 'Smart Dustbin Servo Control & Waste Carrier Chassis',
    },
    {
      id: 'robotics',
      name: 'Robotics Engineering',
      category: 'hardware',
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      level: 'Builder & Designer',
      description: 'Chassis mechanical assembly, differential 4-wheel drive, dual H-Bridge motor drivers (L298N), gear ratios, and torque calculations.',
      specs: ['Dual H-Bridge Driver Logic', 'Chassis Vibration Damping', 'Battery Regulation (7.4V Li-ion)', 'Servo Arm Kinematics'],
      appliedIn: 'Waste Carrying Mobile Robot',
    },
    {
      id: 'integration',
      name: 'Hardware-Software Integration',
      category: 'hardware',
      icon: <Layers className="w-5 h-5 text-cyan-400" />,
      level: 'Core Strength',
      description: 'Bridging physical sensor readings and real-world actuator movements with digital software logic over wireless serial connections.',
      specs: ['HC-05 Bluetooth SPP (9600 Baud)', 'Ultrasonic HC-SR04 Timing Calculations', 'Serial Command Parsing', 'State Machine Logic'],
      appliedIn: 'Waste Carrying Robot & Arduino Sensor Communication',
    },
    {
      id: 'webdev',
      name: 'Web Development',
      category: 'software',
      icon: <Code2 className="w-5 h-5 text-emerald-400" />,
      level: 'Proficient',
      description: 'Crafting responsive, clean web applications using modern HTML5, modern CSS, Tailwind, and interactive JavaScript.',
      specs: ['Single Page Apps (SPAs)', 'Responsive Mobile-First Grids', 'Interactive Canvas & Audio Web APIs', 'Zero-Pill Clean UI Design'],
      appliedIn: 'Interactive Learning Sites for Kids & Portfolio',
    },
    {
      id: 'mobile',
      name: 'Mobile App Creation',
      category: 'software',
      icon: <Smartphone className="w-5 h-5 text-emerald-400" />,
      level: 'App Creator',
      description: 'Designing intuitive, native-feeling mobile interfaces and educational interactive tools for kids.',
      specs: ['Mobile UI Layouts', 'Touch Controls & Responsive Viewports', 'Educational Games', 'State Management'],
      appliedIn: 'Mobile Web Apps & Educational Tools for Kids',
    },
    {
      id: 'karate',
      name: 'Karate Discipline & Focus',
      category: 'other',
      icon: <Shield className="w-5 h-5 text-amber-400" />,
      level: 'Yellow Belt (Since Apr 2026)',
      description: 'Martial arts instills razor-sharp mental concentration, physical stamina, respect, and calm resilience under testing circumstances.',
      specs: ['Kihon & Stance Precision', 'Calm Trouble-Shooting Mindset', 'Dojo Work Ethic', 'Unwavering Perseverance'],
      appliedIn: 'Endurance during 10+ hour circuit wiring and debugging',
    },
    {
      id: 'stem',
      name: 'STEM Problem Solving',
      category: 'other',
      icon: <Binary className="w-5 h-5 text-amber-400" />,
      level: 'Olympiad Winner',
      description: 'Approaching challenges scientifically: breaking down complex systems into testable hypotheses, validating data, and rapid iteration.',
      specs: ['Olympiad Logic & Math', 'Empirical Hypothesis Testing', 'Component Failure Analysis', 'First-Principles Thinking'],
      appliedIn: 'NELTAS & Silverzone Olympiad Gold Medals',
    },
  ];

  const filteredSkills = skillsData.filter(
    (skill) => selectedCategory === 'all' || skill.category === selectedCategory
  );

  const activeSkill = skillsData.find((s) => s.id === activeSkillId) || skillsData[0];

  return (
    <section id="skills" className="py-20 bg-slate-900/30 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
              Technical Arsenal & Mindset
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Skills & Engineering Toolkit
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-xl">
              Fusing low-level electronics with high-level software interfaces and disciplined practice.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs self-start md:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Skills ({skillsData.length})
            </button>
            <button
              onClick={() => setSelectedCategory('hardware')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'hardware'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hardware & Electronics
            </button>
            <button
              onClick={() => setSelectedCategory('software')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'software'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Software & Design
            </button>
            <button
              onClick={() => setSelectedCategory('other')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === 'other'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Discipline & STEM
            </button>
          </div>
        </div>

        {/* Master-Detail / Interactive Grid Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Grid: Skill Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.map((skill) => {
              const isSelected = skill.id === activeSkillId;
              return (
                <div
                  key={skill.id}
                  onClick={() => setActiveSkillId(skill.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-400/80 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center">
                        {skill.icon}
                      </div>
                      <span className="text-xs text-slate-400 font-mono">
                        {skill.level}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-1.5">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                    <span className="text-cyan-400/90 font-medium">Click to inspect</span>
                    <span className="text-slate-500">→</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Inspector Box: Detailed breakdown */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  {activeSkill.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">{activeSkill.name}</h4>
                  <div className="text-xs text-cyan-400 font-medium">{activeSkill.level}</div>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 font-mono capitalize">
                {activeSkill.category}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed my-5">
              {activeSkill.description}
            </p>

            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                  Core Technical Capabilities & Concepts
                </h5>
                <div className="space-y-1.5">
                  {activeSkill.specs.map((spec, i) => (
                    <div
                      key={i}
                      className="text-xs text-slate-300 bg-slate-950/70 border border-slate-800/70 px-3 py-2 rounded-lg flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Real Project Implementation
                </h5>
                <div className="text-xs text-slate-200 bg-slate-800/40 p-3 rounded-lg border border-slate-700/60">
                  <span className="text-cyan-400 font-medium">Applied in: </span>
                  {activeSkill.appliedIn}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
