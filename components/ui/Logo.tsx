import Image from 'next/image'

interface LogoProps {
  variant?: 'color' | 'white' | 'dark'
  size?: number
}

export default function Logo({ variant = 'color', size = 32 }: LogoProps) {
  const wordHawk = variant === 'color' ? '#185FA5' : variant === 'white' ? '#ffffff' : '#042C53'
  const wordLab = variant === 'white' ? '#ffffff' : 'var(--text)'

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <Image
        src="/Hawklab-logo.png"
        alt="HawkLab Logo"
        width={size}
        height={size}
        className="object-contain"
        priority
      />

      <span
        style={{
          fontFamily: 'var(--font-syne)',
          fontWeight: 700,
          fontSize: size * 0.625,
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        <span style={{ color: wordHawk }}>Hawk</span>
        <span style={{ color: wordLab }}>Lab</span>
      </span>
    </span>
  )
}
