import { useState } from 'react'

// This repository holds the API that agents talk to, not a packaged agent. It used
// to show a "curl … | bash" line pointing at a placeholder domain; piping a
// script from an address we do not control into a root shell is never safe advice.
export default function AgentInstaller({ registrationToken, hostname }: { registrationToken: string; hostname: string }) {
  const [copied, setCopied] = useState(false)
  const command = `curl -X POST ${window.location.origin}/api/endpoints/agent/register \\
  -H "Authorization: Bearer $GUARDIAN_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify({ registrationToken, hostname })}'`

  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-3 text-sm">
      <p className="text-bs-gray-light">There is no packaged agent yet. Register the machine from your own script, then send its events to the API. The registration token works once.</p>
      <pre className="overflow-x-auto rounded-lg border border-bs-border bg-bs-black text-bs-gray-light p-3 text-xs"><code>{command}</code></pre>
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={copy} className="bs-btn-secondary text-sm">{copied ? 'Copied' : 'Copy command'}</button>
        <p className="text-xs text-bs-gray-mid"><code>GUARDIAN_API_TOKEN</code> is the token of a signed-in user.</p>
      </div>
    </div>
  )
}
