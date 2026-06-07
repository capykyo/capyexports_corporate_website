type WorkDeviceMockProps = {
  screenSrc: string;
  alt: string;
};

// Black screen rect in iphone15.png (437×888): 12,9 → 413×870; corners are covered by the frame bezel
const SCREEN_INSET = {
  left: "2.75%",
  top: "1.01%",
  right: "2.75%",
  bottom: "1.01%",
} as const;

const WorkDeviceMock: React.FC<WorkDeviceMockProps> = ({ screenSrc, alt }) => {
  return (
    <div className="relative w-full">
      <div
        className="absolute z-0 overflow-hidden"
        style={{
          left: SCREEN_INSET.left,
          top: SCREEN_INSET.top,
          right: SCREEN_INSET.right,
          bottom: SCREEN_INSET.bottom,
        }}
      >
        <img
          src={screenSrc}
          alt=""
          aria-hidden
          className="block h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
      <img
        src="/assets/works/iphone15-frame.png"
        alt={alt}
        width={437}
        height={888}
        className="relative z-10 block w-full h-auto pointer-events-none"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

export default WorkDeviceMock;
