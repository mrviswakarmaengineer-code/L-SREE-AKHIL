import React from 'react';
import { Cpu, Zap, Eye, CheckCircle2 } from 'lucide-react';
import wasteRobotImg from '../assets/images/waste_carrying_robot_1791786708222.jpg';
import smartDustbinImg from '../assets/images/smart_dustbin_maker_1791786730580.jpg';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
            Hardware &amp; Robotics Prototypes
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Projects
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            Real-world electronics prototypes engineered with Arduino micro-controllers, sensors, and mechanical actuators.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-16">
          {/* PROJECT 1: Waste Carrying Robot */}
          <div className="bg-slate-900/80 border border-slate-800/90 rounded-3xl overflow-hidden hover:border-cyan-500/40 transition-all shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-6 sm:p-8 lg:p-10">
              {/* Image */}
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative group">
                  <img
                    src={wasteRobotImg}
                    alt="Waste Carrying Robot prototype with Arduino and 4WD chassis"
                    className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Title, Description & How It Works */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-cyan-400 mb-2 uppercase tracking-wider">
                    Robotics Engineering
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                    Waste Carrying Robot
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    A 4-wheel mobile robotic carrier engineered to collect and transport waste across classrooms, maker spaces, and workshop environments. Powered by an on-board Arduino microcontroller, motor drivers, and high-torque DC gear motors to handle real payloads reliably.
                  </p>

                  {/* How It Works */}
                  <div className="pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      <span>How It Works</span>
                    </h4>

                    <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          1
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Microcontroller &amp; Driver:</strong> An Arduino microcontroller receives motion directives and modulates pulse-width (PWM) signals through an L298N dual H-bridge motor driver.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-855">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          2
                        </span>
                        <div>
                          <strong className="text-white font-semibold">4WD Differential Propulsion:</strong> Four independent DC gear motors enable smooth forward, reverse, and skid-steer pivot turns across floor surfaces.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          3
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Waste Carrier Container:</strong> A dedicated payload bucket mounted onto the aluminum chassis holds debris and unloads collected waste at designated collection points.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          4
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Warning Horn &amp; Headlights:</strong> High-intensity front LED lamps light the travel path, while an audio horn alerts bystanders during transport.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PROJECT 2: Smart Dustbin */}
          <div className="bg-slate-900/80 border border-slate-800/90 rounded-3xl overflow-hidden hover:border-emerald-500/40 transition-all shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-6 sm:p-8 lg:p-10">
              {/* Image */}
              <div className="lg:col-span-6">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative group">
                  <img
                    src={smartDustbinImg}
                    alt="Smart Dustbin prototype with ultrasonic sensor, servo lid and indicator LEDs"
                    className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Title, Description & How It Works */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-emerald-400 mb-2 uppercase tracking-wider">
                    Automated Sanitation &amp; Sensors
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                    Smart Dustbin
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    A touchless, automated waste bin engineered to improve hygiene in schools and public spaces. Features an ultrasonic sensor for automatic lid opening, level indicators (Empty, Half, Full), and an audio buzzer alert when the bin is full.
                  </p>

                  {/* How It Works */}
                  <div className="pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span>How It Works</span>
                    </h4>

                    <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          1
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Ultrasonic Proximity Detection:</strong> The HC-SR04 ultrasonic sensor continuously emits high-frequency sound waves. When a hand approaches within 15 cm, the reflected echo signals the Arduino.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          2
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Motorized Lid Actuation:</strong> The Arduino triggers an SG90 micro-servo motor that rotates from 0° to 90°, automatically lifting the lid touch-free, and closes it after waste is deposited.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          3
                        </span>
                        <div>
                          <strong className="text-white font-semibold">3-Level LED Indicators:</strong> Three dedicated indicator LEDs display real-time capacity inside the bin: <span className="text-emerald-400 font-medium">Green</span> for Empty, <span className="text-amber-400 font-medium">Amber</span> for Half, and <span className="text-rose-400 font-medium">Red</span> for Full.
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                        <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                          4
                        </span>
                        <div>
                          <strong className="text-white font-semibold">Full Capacity Buzzer Alert:</strong> When the garbage level reaches maximum threshold, an on-board piezo buzzer sounds a distinct warning alarm to alert operators to empty the container.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
