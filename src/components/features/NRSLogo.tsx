import nrsLogo from '../../assets/nrs-logo.png'

type NRSLogoProps = {
  className?: string
}

export default function NRSLogo({ className = 'h-10 sm:h-12' }: NRSLogoProps) {
  return (
    <img
      src={nrsLogo}
      alt="Nigeria Revenue Service"
      className={`${className} max-w-full w-auto object-contain`}
    />
  )
}
