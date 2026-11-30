import {
  Code2,
  Cpu,
  Layers,
  Users,
  FolderGit2,
  Calendar,
  Activity
} from 'lucide-react';

export const StudyCircleMockup = () => {
  return (
    <div className="w-full bg-[#1A1625] rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-2xl border border-[#2F2642] overflow-hidden text-[#E2DCEE]">
      {/* Device Browser/App Frame Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#2F2642]/60 px-2 text-[10px] sm:text-xs text-[#9E94B2]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80 inline-block"></span>
          <span className="ml-2 font-mono text-[10px] text-[#A855F7] bg-[#2A1F45] px-2 py-0.5 rounded">
            studycircle.univ-pamulang.ac.id/workspace/cs-research
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 font-mono text-[10px]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
          <span>WEBSOCKET CONNECTED</span>
        </div>
      </div>

      {/* Main App Layout */}
      <div className="grid grid-cols-12 gap-2 bg-[#120E1C] rounded-lg p-2 sm:p-3 font-sans">
        {/* Left Mini Sidebar */}
        <div className="hidden md:flex md:col-span-3 flex-col gap-2.5 border-r border-[#261E38] pr-2">
          <div className="flex items-center gap-2 px-2 py-1.5 bg-[#231A36] rounded-md text-white text-xs font-medium">
            <Layers className="w-3.5 h-3.5 text-[#B58CFF]" />
            <span className="truncate">CS401 Group Sprint</span>
          </div>

          <div className="space-y-1 text-[11px] text-[#A499BC]">
            <div className="flex items-center justify-between px-2 py-1 rounded bg-[#1B142D] text-white">
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3 h-3 text-[#A855F7]" /> Sprint Tasks
              </span>
              <span className="font-mono text-[10px] bg-[#A855F7]/20 text-[#D8B4FE] px-1.5 py-0.2 rounded">18</span>
            </div>
            <div className="flex items-center justify-between px-2 py-1 rounded hover:bg-[#1B142D]/50 transition-colors">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-[#9E94B2]" /> Milestones
              </span>
              <span className="font-mono text-[10px] text-[#867B9E]">Nov 2024</span>
            </div>
            <div className="flex items-center justify-between px-2 py-1 rounded hover:bg-[#1B142D]/50 transition-colors">
              <span className="flex items-center gap-1.5">
                <FolderGit2 className="w-3 h-3 text-[#9E94B2]" /> Architecture Docs
              </span>
              <span className="font-mono text-[10px] text-[#867B9E]">v2.4</span>
            </div>
            <div className="flex items-center justify-between px-2 py-1 rounded hover:bg-[#1B142D]/50 transition-colors">
              <span className="flex items-center gap-1.5">
                <Users className="w-3 h-3 text-[#9E94B2]" /> Team Peers
              </span>
              <span className="font-mono text-[10px] text-[#10B981]">6 online</span>
            </div>
          </div>

          <div className="mt-auto pt-2 border-t border-[#261E38] text-[10px] font-mono text-[#8C80A6]">
            <div>MySQL 3NF Engine</div>
            <div className="text-[#10B981]">Query Time: 12ms</div>
          </div>
        </div>

        {/* Center Workspace Content */}
        <div className="col-span-12 md:col-span-9 flex flex-col gap-2.5">
          {/* Top Bar inside content */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div>
              <h4 className="text-xs sm:text-sm font-semibold text-white tracking-tight flex items-center gap-1.5">
                StudyCircle Core Platform
                <span className="text-[10px] font-mono bg-[#8B5CF6]/30 text-[#D8B4FE] border border-[#A855F7]/40 px-2 py-0.5 rounded-full">
                  3NF Normalized
                </span>
              </h4>
              <p className="text-[10px] text-[#9E94B2]">Active Task Sprint & Academic Group Coordination</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono bg-[#1E1732] px-2 py-1 rounded text-[#D8B4FE] border border-[#3A2D57]">
                Laravel 11 • REST API
              </span>
            </div>
          </div>

          {/* Kanban / Task Columns */}
          <div className="grid grid-cols-3 gap-2">
            {/* Column 1: In Progress */}
            <div className="bg-[#181226] border border-[#2D2344] rounded-md p-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#C4B5FD] mb-1.5">
                <span>In Progress</span>
                <span className="text-[9px] font-mono bg-[#2F244A] px-1 rounded">2</span>
              </div>
              <div className="space-y-1.5">
                <div className="bg-[#211933] p-1.5 rounded border border-[#3A2F55] text-[10px]">
                  <div className="font-medium text-white">OAuth2 Session Guard</div>
                  <div className="text-[9px] text-[#8E83A8] mt-0.5">Role-based student access</div>
                  <div className="mt-1 flex items-center justify-between text-[8px] font-mono">
                    <span className="text-[#A855F7]">#SEC-09</span>
                    <span className="text-[#FBBF24]">High Priority</span>
                  </div>
                </div>
                <div className="bg-[#211933] p-1.5 rounded border border-[#3A2F55] text-[10px]">
                  <div className="font-medium text-white">Workspace Sync Queue</div>
                  <div className="text-[9px] text-[#8E83A8] mt-0.5">Async event dispatcher</div>
                  <div className="mt-1 flex items-center justify-between text-[8px] font-mono">
                    <span className="text-[#A855F7]">#SYS-14</span>
                    <span className="text-[#10B981]">14ms Latency</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Code Review */}
            <div className="bg-[#181226] border border-[#2D2344] rounded-md p-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#C4B5FD] mb-1.5">
                <span>Code Review</span>
                <span className="text-[9px] font-mono bg-[#2F244A] px-1 rounded">1</span>
              </div>
              <div className="bg-[#211933] p-1.5 rounded border border-[#3A2F55] text-[10px]">
                <div className="font-medium text-white">Database Index Tuning</div>
                <div className="text-[9px] text-[#8E83A8] mt-0.5">Covering index on task_participants</div>
                <div className="mt-1 flex items-center justify-between text-[8px] font-mono">
                  <span className="text-[#A855F7]">#DB-42</span>
                  <span className="text-[#60A5FA]">PR #24</span>
                </div>
              </div>
            </div>

            {/* Column 3: Completed */}
            <div className="bg-[#181226] border border-[#2D2344] rounded-md p-2">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#C4B5FD] mb-1.5">
                <span>Completed</span>
                <span className="text-[9px] font-mono bg-[#2F244A] px-1 rounded">12</span>
              </div>
              <div className="space-y-1.5">
                <div className="bg-[#211933] p-1.5 rounded border border-[#3A2F55] text-[10px] opacity-80">
                  <div className="font-medium text-white line-through text-[#9E94B2]">Task Milestone REST Engine</div>
                  <div className="mt-1 flex items-center justify-between text-[8px] font-mono">
                    <span className="text-[#10B981]">✓ Verified</span>
                    <span className="text-[#9E94B2]">100% SNE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="flex items-center justify-between bg-[#191329] px-2.5 py-1.5 rounded border border-[#2F2548] text-[9px] font-mono text-[#9E94B2]">
            <span className="flex items-center gap-1">
              <Activity className="w-3 h-3 text-[#10B981]" />
              System Status: <strong className="text-white">Active Production Build</strong>
            </span>
            <span className="text-[#C4B5FD]">Payload: 4.2 KB / Query Avg: 11.4ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PotensikuMockup = () => {
  return (
    <div className="w-full bg-[#181324] rounded-xl p-3 border border-[#2F2547] shadow-xl text-[#E2DCEE]">
      <div className="flex items-center justify-between border-b border-[#2C2145] pb-2 mb-2 text-[10px] font-mono text-[#A498BF]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#A855F7] animate-pulse"></span>
          <span>POTENSIKU TALENT DIAGNOSTIC MATRIX</span>
        </div>
        <span className="text-[#10B981]">6/6 AXES COMPUTED</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        {/* Radar Chart Visual Representation */}
        <div className="relative flex flex-col items-center justify-center p-2 bg-[#120E1C] rounded-lg border border-[#281E3D]">
          <svg className="w-36 h-36" viewBox="0 0 100 100">
            {/* Hexagon Polygons Grid */}
            <polygon
              points="50,10 85,30 85,70 50,90 15,70 15,30"
              fill="none"
              stroke="#2E234A"
              strokeWidth="0.8"
            />
            <polygon
              points="50,22 75,36 75,64 50,78 25,64 25,36"
              fill="none"
              stroke="#3B2E5C"
              strokeWidth="0.8"
            />
            <polygon
              points="50,34 65,42 65,58 50,66 35,58 35,42"
              fill="none"
              stroke="#493A70"
              strokeWidth="0.8"
            />

            {/* Radar Spider Filled Shape */}
            <polygon
              points="50,15 82,34 78,66 50,85 20,68 18,34"
              fill="rgba(168, 85, 247, 0.35)"
              stroke="#B58CFF"
              strokeWidth="1.5"
            />

            {/* Vertex Dots */}
            <circle cx="50" cy="15" r="2" fill="#D8B4FE" />
            <circle cx="82" cy="34" r="2" fill="#D8B4FE" />
            <circle cx="78" cy="66" r="2" fill="#D8B4FE" />
            <circle cx="50" cy="85" r="2" fill="#D8B4FE" />
            <circle cx="20" cy="68" r="2" fill="#D8B4FE" />
            <circle cx="18" cy="34" r="2" fill="#D8B4FE" />
          </svg>
          <div className="text-[9px] font-mono text-[#C4B5FD] mt-1">
            Overall Potential Index: <strong className="text-white">96.4 / 100</strong>
          </div>
        </div>

        {/* Competency Metric Bars */}
        <div className="space-y-1.5 text-[10px]">
          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#D8B4FE] mb-0.5">
              <span>Backend Architecture</span>
              <span>98%</span>
            </div>
            <div className="w-full bg-[#241A3B] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#A855F7] h-full rounded-full" style={{ width: '98%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#D8B4FE] mb-0.5">
              <span>Algorithmic Rigor</span>
              <span>94%</span>
            </div>
            <div className="w-full bg-[#241A3B] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#B58CFF] h-full rounded-full" style={{ width: '94%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#D8B4FE] mb-0.5">
              <span>Database Normalization</span>
              <span>96%</span>
            </div>
            <div className="w-full bg-[#241A3B] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#8B5CF6] h-full rounded-full" style={{ width: '96%' }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[9px] font-mono text-[#D8B4FE] mb-0.5">
              <span>Computer Vision & AI</span>
              <span>92%</span>
            </div>
            <div className="w-full bg-[#241A3B] h-1.5 rounded-full overflow-hidden">
              <div className="bg-[#C084FC] h-full rounded-full" style={{ width: '92%' }}></div>
            </div>
          </div>

          <div className="pt-1 border-t border-[#2C2145] flex items-center justify-between text-[8px] font-mono text-[#9E94B2]">
            <span>ENGINE: LARAVEL / REST API</span>
            <span className="text-[#10B981]">DIAGNOSTIC VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CnnDefectMockup = () => {
  return (
    <div className="w-full bg-[#181324] rounded-xl p-3 border border-[#2F2547] shadow-xl text-[#E2DCEE]">
      <div className="flex items-center justify-between border-b border-[#2C2145] pb-2 mb-2 text-[10px] font-mono text-[#A498BF]">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-[#B58CFF]" />
          <span>CNN INFERENCE PIPELINE (TFLITE EDGE)</span>
        </div>
        <span className="text-[#10B981] font-mono">LATENCY: 14.8 ms</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
        {/* Specimen Inspection Frame with Bounding Box */}
        <div className="relative bg-[#100D1A] rounded-lg p-2 border border-[#2B2042] flex flex-col items-center justify-center min-h-[110px]">
          <div className="relative w-full h-24 bg-[#1F1733] rounded flex items-center justify-center overflow-hidden">
            {/* Visual Representation of Cotton Bud Specimen */}
            <div className="w-20 h-1.5 bg-[#D1D5DB] rounded-full relative">
              {/* Cotton tip left */}
              <div className="absolute -left-3 -top-1.5 w-5 h-4 bg-white rounded-full opacity-90 shadow-sm"></div>
              {/* Cotton tip right (defective tip) */}
              <div className="absolute -right-3 -top-2 w-5 h-5 bg-[#F87171] rounded-lg opacity-90 border border-[#DC2626]"></div>
            </div>

            {/* Target Bounding Box */}
            <div className="absolute right-2 top-2 bottom-2 w-14 border border-dashed border-[#EF4444] rounded bg-[#EF4444]/15 flex flex-col justify-between p-1">
              <span className="text-[7px] font-mono text-[#FECACA] bg-[#DC2626]/80 px-1 rounded">
                CRIMP_DEFECT
              </span>
              <span className="text-[7px] font-mono text-white text-right">96.4%</span>
            </div>

            {/* Grid scanlines overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#8B5CF6]/5 to-transparent pointer-events-none"></div>
          </div>
          <div className="w-full flex items-center justify-between text-[8px] font-mono text-[#9E94B2] mt-1">
            <span>RES: 224x224 RGB</span>
            <span className="text-[#EF4444]">DEFECT CLASSIFIED</span>
          </div>
        </div>

        {/* Training Loss / Accuracy Curve */}
        <div className="bg-[#120E1C] rounded-lg p-2 border border-[#2B2042] flex flex-col justify-between">
          <div className="text-[9px] font-mono text-[#C4B5FD] flex items-center justify-between mb-1">
            <span>Loss & Accuracy Convergence</span>
            <span className="text-[#10B981]">94.2% Prec</span>
          </div>

          {/* SVG Line Graph */}
          <svg className="w-full h-16" viewBox="0 0 160 60">
            {/* Grid lines */}
            <line x1="0" y1="15" x2="160" y2="15" stroke="#251C3B" strokeWidth="1" strokeDasharray="2" />
            <line x1="0" y1="35" x2="160" y2="35" stroke="#251C3B" strokeWidth="1" strokeDasharray="2" />
            <line x1="0" y1="55" x2="160" y2="55" stroke="#251C3B" strokeWidth="1" />

            {/* Accuracy Curve (Green) */}
            <path
              d="M 5,50 Q 30,35 60,20 T 110,12 T 155,8"
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
            />

            {/* Loss Curve (Purple) */}
            <path
              d="M 5,12 Q 30,30 60,42 T 110,50 T 155,54"
              fill="none"
              stroke="#A855F7"
              strokeWidth="2"
            />
          </svg>

          <div className="flex items-center justify-between text-[8px] font-mono text-[#9E94B2] pt-1 border-t border-[#281D3E]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span> Acc: 94.2%
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]"></span> Loss: 0.082
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
