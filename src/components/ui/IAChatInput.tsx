import React from 'react'

type IconDef = {
  node: React.ReactNode
  onClick?: (e?: React.MouseEvent) => void
  active?: boolean
  title?: string
}

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  containerClassName?: string
  inputClassName?: string
  /** optional custom icons to show in the upload area */
  icons?: IconDef[]
  /** align the upload/icons area to the right when true */
  alignRight?: boolean
}

export default function IAChatInput({ containerClassName = '', inputClassName = '', id, icons, alignRight = false, ...rest }: Props) {
  const inputId = (id as string) || `input-text-${Math.random().toString(36).slice(2, 9)}`
  const iconCount = icons ? icons.length : 0
  const iconWidth = 36 // px per icon (approx)
  const iconGap = 8
  const iconArea = iconCount > 0 ? iconCount * iconWidth + Math.max(0, iconCount - 1) * iconGap + 12 : 0

  const iconsPresent = !!(icons && icons.length > 0)

  return (
    <div className={`container-ia-chat relative ${alignRight && iconsPresent ? 'flex items-center' : ''} ${containerClassName}`}>
      <input type="checkbox" name="input-voice" id={`voice-${inputId}`} className="input-voice" style={{ display: 'none' }} />
      <input
        id={inputId}
        type="text"
        className={`${inputClassName} ${alignRight && iconsPresent ? 'flex-1' : ''}`}
        style={{ paddingRight: !alignRight && iconArea ? `${iconArea}px` : undefined }}
        {...rest}
      />
      

      {iconsPresent && alignRight ? (
        <div className="flex items-center gap-2 ml-2 pointer-events-none" aria-hidden>
          {icons!.map((ic, i) => (
            <button
              key={i}
              type="button"
              title={ic.title}
              onClick={(e) => ic.onClick?.(e)}
              className={`upload-file p-1 rounded-full transition-colors pointer-events-auto ${ic.active ? 'text-[#8B1A1A] bg-white/10' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {ic.node}
            </button>
          ))}
        </div>
      ) : null}

      

      <label htmlFor={`voice-${inputId}`} className="label-voice" aria-hidden>
        <svg className="icon-voice" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M12 4v16m4-13v10M8 7v10m12-6v2M4 11v2" />
        </svg>
        <div className="ai" aria-hidden>
          <div className="container">
            <div className="c c4" />
            <div className="c c1" />
            <div className="c c2" />
            <div className="c c3" />
            <div className="rings" />
          </div>
          <div className="glass" />
        </div>
        <div className="text-voice" aria-hidden>
          <p>Conversation Started</p>
          <p>Press to cancel the conversation</p>
        </div>
      </label>

      <label htmlFor={inputId} className="label-text" aria-hidden>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m5 12l7-7l7 7m-7 7V5" />
        </svg>
      </label>
    </div>
  )
}
