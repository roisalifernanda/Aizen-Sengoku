import { useState } from 'react'
import { profile } from '../data/profile'

export function useCvDownload(onSuccess) {
  const [isDownloading, setIsDownloading] = useState(false)

  const downloadCv = () => {
    if (isDownloading) return

    setIsDownloading(true)
    setTimeout(() => {
      // Trigger download
      const link = document.createElement('a')
      link.href = profile.cv.file
      link.download = profile.cv.downloadName || 'CV_AizenSengoku.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      setIsDownloading(false)
      onSuccess?.('CV berhasil diunduh!')
    }, 800)
  }

  return { isDownloading, downloadCv }
}
