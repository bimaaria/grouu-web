import { ref } from 'vue'

export function useRecorder(
  onSuccess: () => Promise<void> | void,
  onError: (err: string) => void,
) {
  const isRecording = ref(false)
  const isProcessing = ref(false)
  const status = ref('Tap to start recording')

  let mediaRecorder: MediaRecorder | null = null
  let chunks: BlobPart[] = []
  let shouldProcess = false

  async function startRecording() {
    chunks = []
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorder = new MediaRecorder(stream)

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data)
      mediaRecorder.onstop = async () => {
        if (!shouldProcess) return
        isProcessing.value = true
        status.value = 'Processing…'

        const blob = new Blob(chunks, { type: 'audio/webm' })
        const form = new FormData()
        form.append('audio', blob, 'recording.webm')

        try {
          const res = await fetch('http://localhost:8080/chat', { method: 'POST', body: form })
          const data = await res.json() as { error?: string }
          if (data.error) {
            onError(data.error)
            status.value = 'Tap to record again'
          } else {
            await onSuccess()
          }
        } catch (err) {
          onError(String(err))
          status.value = 'Tap to record again'
        } finally {
          isProcessing.value = false
        }
      }

      mediaRecorder.start()
      isRecording.value = true
      shouldProcess = false
      status.value = 'Recording… tap to stop'
    } catch {
      onError('Microphone access denied. Please allow access and try again.')
    }
  }

  function stopRecording() {
    if (!mediaRecorder) return
    shouldProcess = true
    isRecording.value = false
    mediaRecorder.stop()
    mediaRecorder.stream.getTracks().forEach(t => t.stop())
  }

  function cancelRecording() {
    if (!mediaRecorder || !isRecording.value) return
    shouldProcess = false
    isRecording.value = false
    mediaRecorder.stop()
    mediaRecorder.stream.getTracks().forEach(t => t.stop())
    status.value = 'Tap to start recording'
  }

  async function toggle() {
    if (!isRecording.value) {
      await startRecording()
    } else {
      stopRecording()
    }
  }

  return { isRecording, isProcessing, status, toggle, cancelRecording }
}
