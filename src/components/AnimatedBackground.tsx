export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/sky-bg.jpg')",
        backgroundAttachment: 'fixed',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,35,62,0.35) 0%, rgba(8,35,62,0.15) 50%, rgba(8,35,62,0.6) 100%)',
        }}
      />
    </div>
  )
}
