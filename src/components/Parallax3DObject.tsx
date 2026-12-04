import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';

type Parallax3DObjectProps = {
  src: string;
  alt: string;
  scrollProgress?: MotionValue<number>;
  className?: string;
  imgClassName?: string;
  showRings?: boolean;
  floatDistance?: number;
  floatDuration?: number;
  parallaxY?: [number | string, number | string];
  parallaxRotate?: [number, number];
  parallaxScale?: [number, number];
  fetchPriority?: 'high' | 'low' | 'auto';
};

export function Parallax3DObject({
  src,
  alt,
  scrollProgress,
  className = '',
  imgClassName = '',
  showRings = true,
  floatDistance = 12,
  floatDuration = 6.5,
  parallaxY = [0, -56],
  parallaxRotate = [-4, 10],
  parallaxScale = [1, 1.09],
  fetchPriority
}: Parallax3DObjectProps) {
  const reduce = useReducedMotion();
  const fallbackProgress = useMotionValue(0);

  const smoothProgress = useSpring(scrollProgress ?? fallbackProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35
  });

  const y = useTransform(smoothProgress, [0, 1], parallaxY);
  const rotate = useTransform(smoothProgress, [0, 1], parallaxRotate);
  const scale = useTransform(smoothProgress, [0, 1], parallaxScale);

  const ringFrontRotate = useTransform(smoothProgress, [0, 1], [-8, 18]);
  const ringBackRotate = useTransform(smoothProgress, [0, 1], [12, -16]);

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Back orbital halo ring */}
      {showRings && (
        <motion.svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          style={reduce || !scrollProgress ? undefined : { rotate: ringBackRotate }}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35 will-change-transform"
          fill="none"
        >
          <ellipse
            cx="200"
            cy="200"
            rx="178"
            ry="64"
            transform="rotate(-22 200 200)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle
            cx="200"
            cy="200"
            r="142"
            stroke="#65AFFF"
            strokeWidth="1"
            strokeDasharray="5 7"
          />
        </motion.svg>
      )}

      {/* GPU-composited 3D Render with spring scroll parallax + gentle ambient float */}
      <motion.div
        style={
          reduce
            ? undefined
            : scrollProgress
              ? { y, rotate, scale }
              : undefined
        }
        className="relative z-10 flex items-center justify-center will-change-transform"
      >
        <motion.img
          src={src}
          alt={alt}
          decoding="async"
          fetchPriority={fetchPriority}
          animate={
            reduce
              ? undefined
              : {
                  y: [-floatDistance / 2, floatDistance / 2, -floatDistance / 2]
                }
          }
          transition={
            reduce
              ? undefined
              : {
                  duration: floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }
          }
          className={`h-auto w-full object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.22)] will-change-transform ${imgClassName}`}
        />
      </motion.div>

      {/* Front foreground orbital arc */}
      {showRings && (
        <motion.svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          style={reduce || !scrollProgress ? undefined : { rotate: ringFrontRotate }}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full opacity-65 will-change-transform"
          fill="none"
        >
          <path
            d="M 46 254 A 174 62 -22 0 0 354 146"
            stroke="#65AFFF"
            strokeWidth="1.75"
          />
          <circle cx="354" cy="146" r="4.5" fill="#65AFFF" />
        </motion.svg>
      )}
    </div>
  );
}
