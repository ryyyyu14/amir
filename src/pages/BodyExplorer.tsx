import { useState, useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Float, Stars, Html, useGLTF, Center, Sphere } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Brain, Heart, Wind, Droplets, Info, Loader2, User, Scan, Box, Layers } from "lucide-react";
import * as THREE from 'three';

const organs = [
  {
    id: "brain",
    name: "الدماغ",
    color: "#f472b6", // pink
    position: [0, 1.1, 0.05],
    icon: <Brain className="w-6 h-6" />,
    concept: "الشبكات العصبية ونظرية المخططات",
    formula: "W = f(X) + b",
    description:
      "يستخدم الدماغ مليارات الخلايا العصبية التي يمكن نمذجتها رياضياً باستخدام نظرية المخططات والشبكات العصبية الاصطناعية لفهم كيفية معالجة المعلومات.",
  },
  {
    id: "heart",
    name: "القلب",
    color: "#ef4444", // red
    position: [0.08, 0.25, 0.1],
    icon: <Heart className="w-6 h-6" />,
    concept: "الدوال الجيبية (Sinusoidal Functions)",
    formula: "y(t) = A sin(ωt + φ)",
    description:
      "يمكن نمذجة نبضات القلب باستخدام الدوال الدورية. يُستخدم هذا في تحليل إشارات تخطيط كهربية القلب (ECG) لاكتشاف التشوهات.",
  },
  {
    id: "lungs",
    name: "الرئتين",
    color: "#fca5a5", // light red/pink
    position: [0, 0.3, 0.05],
    icon: <Wind className="w-6 h-6" />,
    concept: "ديناميكا الموائع وحجم التنفس",
    formula: "V(t) = V0 (1 - e^(-t/RC))",
    description:
      "تتبع دورات التنفس أنماطاً دورية. تساعد الرياضيات في نمذجة تدفق الهواء وسعة الرئة، مما يفيد في أجهزة التنفس الصناعي.",
  },
  {
    id: "liver",
    name: "الكبد",
    color: "#78350f", // dark brown/red
    position: [-0.15, -0.1, 0.1],
    icon: <Droplets className="w-6 h-6" />,
    concept: "الحركية الدوائية (Pharmacokinetics)",
    formula: "dC/dt = -kC",
    description:
      "يقوم الكبد باستقلاب الأدوية. تُستخدم المعادلات التفاضلية لنمذجة معدل تصفية الدواء من الجسم لتحديد الجرعات الآمنة.",
  },
  {
    id: "kidneys",
    name: "الكليتين",
    color: "#991b1b", // dark red
    position: [0, -0.2, -0.15],
    icon: <Activity className="w-6 h-6" />,
    concept: "معدل الترشيح الكبيبي (GFR)",
    formula: "GFR = (U_cr × V) / P_cr",
    description:
      "تُستخدم الرياضيات لحساب كفاءة الكلى في تصفية الدم، وهو مؤشر حيوي لتشخيص أمراض الكلى وتعديل جرعات الأدوية.",
  },
  {
    id: "intestines",
    name: "الأمعاء",
    color: "#fcd34d", // amber/yellowish
    position: [0, -0.5, 0.1],
    icon: <Activity className="w-6 h-6" />,
    concept: "مساحة السطح والامتصاص",
    formula: "A = 2πrh + 2πr² (Fractal Geometry)",
    description:
      "تستخدم الأمعاء بنية تشبه الفركتلات (الزغابات) لزيادة مساحة السطح للامتصاص بشكل هائل داخل مساحة صغيرة.",
  }
];

function HumanModel({ viewMode }: { viewMode: 'solid' | 'xray' | 'wireframe' }) {
  const { scene } = useGLTF('/human_body_optimized.glb');
  
  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (viewMode === 'wireframe') {
          mesh.material = new THREE.MeshBasicMaterial({ 
            color: 0x00ffff, 
            wireframe: true, 
            transparent: true, 
            opacity: 0.05 
          });
        } else if (viewMode === 'xray') {
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: 0x44aaff,
            emissive: 0x114488,
            emissiveIntensity: 0.5,
            transmission: 0.9,
            opacity: 1,
            metalness: 0.1,
            roughness: 0.2,
            ior: 1.2,
            thickness: 1,
            transparent: true,
            side: THREE.DoubleSide,
          });
        } else {
          // Solid
          mesh.material = new THREE.MeshStandardMaterial({
            color: 0xffd0b0, // skin tone
            roughness: 0.6,
            metalness: 0.1,
          });
        }
      }
    });
  }, [scene, viewMode]);

  // Center and scale the model appropriately
  return (
    <Center position={[0, -1, 0]}>
      <primitive object={scene} scale={[0.5, 0.5, 0.5]} />
    </Center>
  );
}

// Preload the model
useGLTF.preload('/human_body_optimized.glb');

function OrganMarker({
  organ,
  onClick,
  isSelected,
  viewMode,
}: {
  organ: any;
  onClick: () => void;
  isSelected: boolean;
  viewMode: 'solid' | 'xray' | 'wireframe';
}) {
  const isVisible = viewMode !== 'solid' || isSelected;

  return (
    <group position={organ.position as [number, number, number]}>
      {/* Glowing inner organ representation */}
      {isVisible && (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Sphere args={[0.04, 32, 32]} scale={isSelected ? 1.2 : 1}>
            <meshStandardMaterial 
              color={organ.color} 
              emissive={organ.color}
              emissiveIntensity={isSelected ? 2 : 0.5}
              transparent
              opacity={0.8}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
        </Float>
      )}

      <Html center zIndexRange={[100, 0]}>
        <AnimatePresence>
          {isVisible && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.2 }}
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              className={`relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full shadow-lg border-2 transition-colors cursor-pointer ${
                isSelected ? 'bg-white border-blue-500 z-50' : 'bg-white/80 border-transparent hover:bg-white z-10'
              }`}
              style={{ color: organ.color }}
              title={organ.name}
            >
              {isSelected && (
                <span className="absolute inset-0 rounded-full animate-ping opacity-75" style={{ backgroundColor: organ.color }}></span>
              )}
              <span className="relative z-10">{organ.icon}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </Html>
    </group>
  );
}

export default function BodyExplorer() {
  const [selectedOrgan, setSelectedOrgan] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<'solid' | 'xray' | 'wireframe'>('xray');

  return (
    <div className="h-[calc(100vh-72px-72px)] md:h-[calc(100vh-4rem)] flex flex-col md:flex-row gap-4 p-4 md:p-6">
      {/* 3D Viewport */}
      <div className="flex-1 bg-slate-900 rounded-3xl overflow-hidden relative shadow-inner border border-slate-800 min-h-[55vh] md:min-h-0 flex flex-col">
        
        {/* Top Controls */}
        <div className="absolute top-4 left-4 right-4 md:top-6 md:left-6 md:right-6 z-10 flex justify-between items-start pointer-events-none">
          <div className="bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs md:text-sm font-medium border border-white/10 flex items-center gap-2 pointer-events-auto shadow-lg">
            <Info className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">اضغط على العلامات لاستكشاف الأعضاء</span>
            <span className="sm:hidden">استكشف الأعضاء</span>
          </div>
          
          {/* View Mode Controls */}
          <div className="flex flex-col gap-2 pointer-events-auto">
            <button onClick={() => setViewMode('solid')} className={`p-2.5 rounded-xl backdrop-blur-md border transition-all shadow-lg ${viewMode === 'solid' ? 'bg-cyan-500 border-cyan-400 text-white scale-110' : 'bg-black/50 border-white/10 text-slate-300 hover:bg-black/70 hover:scale-105'}`} title="صلب">
              <User className="w-5 h-5" />
            </button>
            <button onClick={() => setViewMode('xray')} className={`p-2.5 rounded-xl backdrop-blur-md border transition-all shadow-lg ${viewMode === 'xray' ? 'bg-cyan-500 border-cyan-400 text-white scale-110' : 'bg-black/50 border-white/10 text-slate-300 hover:bg-black/70 hover:scale-105'}`} title="أشعة سينية">
              <Scan className="w-5 h-5" />
            </button>
            <button onClick={() => setViewMode('wireframe')} className={`p-2.5 rounded-xl backdrop-blur-md border transition-all shadow-lg ${viewMode === 'wireframe' ? 'bg-cyan-500 border-cyan-400 text-white scale-110' : 'bg-black/50 border-white/10 text-slate-300 hover:bg-black/70 hover:scale-105'}`} title="شبكي">
              <Box className="w-5 h-5" />
            </button>
          </div>
        </div>

        <Canvas camera={{ position: [0, 1, 4], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-10, 5, -10]} intensity={1} color="#38bdf8" />
          <spotLight
            position={[0, 10, 5]}
            intensity={2}
            angle={0.5}
            penumbra={1}
            color="#f8fafc"
          />
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />

          <Suspense fallback={
            <Html center>
              <div className="flex flex-col items-center gap-3 bg-slate-900/80 p-6 rounded-2xl backdrop-blur-md border border-slate-700 shadow-2xl">
                <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
                <span className="text-white font-bold text-lg">جاري تحميل المجسم...</span>
                <span className="text-slate-400 text-sm">يرجى الانتظار</span>
              </div>
            </Html>
          }>
            <HumanModel viewMode={viewMode} />
            {organs.map((organ) => (
              <OrganMarker
                key={organ.id}
                organ={organ}
                isSelected={selectedOrgan?.id === organ.id}
                onClick={() => setSelectedOrgan(organ)}
                viewMode={viewMode}
              />
            ))}
          </Suspense>

          <OrbitControls 
            enablePan={false} 
            minDistance={2} 
            maxDistance={8} 
            target={[0, 0.5, 0]} 
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>

        {/* Mobile Shortcuts (Horizontal Scroll) */}
        <div className="absolute bottom-4 left-0 right-0 z-10 md:hidden px-4">
          <div className="flex gap-3 overflow-x-auto pb-2 pt-2 snap-x scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {organs.map(organ => (
              <button
                key={organ.id}
                onClick={() => setSelectedOrgan(organ)}
                className={`snap-center shrink-0 flex items-center gap-2 px-5 py-3 rounded-2xl backdrop-blur-md border transition-all shadow-lg ${selectedOrgan?.id === organ.id ? 'bg-white text-slate-900 border-white scale-105' : 'bg-black/60 text-white border-white/20 hover:bg-black/80'}`}
              >
                <div style={{ color: selectedOrgan?.id === organ.id ? organ.color : 'inherit' }}>
                  {organ.icon}
                </div>
                <span className="text-sm font-bold whitespace-nowrap">{organ.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="w-full md:w-[400px] shrink-0 flex flex-col gap-4 overflow-y-auto pb-8 md:pb-0">
        <AnimatePresence mode="wait">
          {selectedOrgan ? (
            <motion.div
              key={selectedOrgan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 flex-1 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{ backgroundColor: selectedOrgan.color }}
                >
                  {selectedOrgan.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">
                    {selectedOrgan.name}
                  </h2>
                  <p className="text-slate-500 text-sm">الرياضيات والطب</p>
                </div>
              </div>

              <div className="space-y-6 flex-1">
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    المفهوم الرياضي
                  </h3>
                  <p className="text-lg font-bold text-slate-800">
                    {selectedOrgan.concept}
                  </p>
                </div>

                <div className="bg-slate-900 p-5 rounded-2xl shadow-inner relative overflow-hidden">
                  <div className="absolute inset-0 bg-emerald-500/5 animate-pulse"></div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 relative z-10">
                    المعادلة
                  </h3>
                  <code
                    className="text-xl font-mono text-emerald-400 block text-center py-2 relative z-10"
                    dir="ltr"
                  >
                    {selectedOrgan.formula}
                  </code>
                </div>

                <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100/50">
                  <h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    التطبيق الطبي
                  </h3>
                  <p className="text-slate-700 leading-relaxed font-medium">
                    {selectedOrgan.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex-1 flex flex-col items-center justify-center text-center text-slate-500 min-h-[300px]"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white">
                <Activity className="w-12 h-12 text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">استكشف التشريح</h3>
              <p className="text-base font-medium text-slate-500 max-w-[280px] leading-relaxed">
                اضغط على أي عضو في المجسم ثلاثي الأبعاد أو استخدم الاختصارات لعرض المعلومات الرياضية والطبية المتعلقة به.
              </p>
              
              {/* Desktop Shortcuts */}
              <div className="hidden md:grid grid-cols-2 gap-3 mt-8 w-full">
                {organs.map(organ => (
                  <button
                    key={organ.id}
                    onClick={() => setSelectedOrgan(organ)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all text-right group"
                  >
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white shadow-sm group-hover:scale-110 transition-transform" style={{ color: organ.color }}>
                      {organ.icon}
                    </div>
                    <span className="font-bold text-slate-700">{organ.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
