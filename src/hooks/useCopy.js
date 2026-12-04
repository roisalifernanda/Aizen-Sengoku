import { useState } from 'react'

export function useCopy(onNotify) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async (text, label = 'Teks') => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        onNotify?.(`${label} berhasil disalin!`)
        setTimeout(() => setCopied(false), 2000)
      } else {
        // Fallback for older browsers or insecure contexts
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        const successful = document.execCommand('copy')
        document.body.removeChild(textArea)

        if (successful) {
          setCopied(true)
          onNotify?.(`${label} berhasil disalin!`)
          setTimeout(() => setCopied(false), 2000)
        } else {
          onNotify?.(`Salin manual: ${text}`)
        }
      }
    } catch {
      onNotify?.(`Salin manual: ${text}`)
    }
  }

  return { copied, copyToClipboard }
}
