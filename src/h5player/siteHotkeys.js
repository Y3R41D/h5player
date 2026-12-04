/*!
 * @name         siteHotkeys.js
 * @description  Per-site hotkey editor, stores an override in the site's localStorage
 * @version      0.0.1
 * @github       https://github.com/xxxily/h5player
 */
import configManager, { hotkeyLabel } from './configManager'

const MODIFIER_KEYS = ['control', 'shift', 'alt', 'meta', 'capslock']

/* Build a "ctrl+shift+x" style key name from a keyboard event, compatible with HotkeysRunner */
function hotkeyFromEvent (event) {
  const key = event.key.toLowerCase()
  if (MODIFIER_KEYS.includes(key)) { return '' }

  const mods = []
  if (event.ctrlKey) { mods.push('ctrl') }
  if (event.altKey) { mods.push('alt') }
  if (event.shiftKey) { mods.push('shift') }
  if (event.metaKey) { mods.push('meta') }

  return mods.concat(key === ' ' ? 'space' : key).join('+')
}

function getHotkeys () {
  const hotkeys = configManager.get('hotkeys')
  if (!Array.isArray(hotkeys)) { return [] }
  return JSON.parse(JSON.stringify(hotkeys)).map(item => ({ ...item, desc: hotkeyLabel(item) || item.desc }))
}

function hasLocalOverride () {
  try {
    return window.localStorage.getItem(configManager.getConfKeyName('hotkeys')) !== null
  } catch (e) {
    return false
  }
}

function cleanHotkeys (hotkeys) {
  /* keyBindings is added by HotkeysRunner at runtime, it should not be persisted */
  return hotkeys.map(item => {
    const { keyBindings, ...conf } = item
    return conf
  })
}

function makeButton (text, onClick) {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.textContent = text
  btn.setAttribute('style', 'padding:4px 10px;border:1px solid #4a4d55;border-radius:6px;background:#2b2d31;color:#e8e8e8;cursor:pointer;font:inherit;white-space:nowrap')
  btn.addEventListener('click', onClick)
  return btn
}

export function openSiteHotkeysPanel () {
  if (document.getElementById('h5player-site-hotkeys')) { return }

  const hotkeys = getHotkeys()
  let captureIndex = null

  const overlay = document.createElement('div')
  overlay.id = 'h5player-site-hotkeys'
  overlay.setAttribute('style', 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;color:#e8e8e8;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif')

  const panel = document.createElement('div')
  panel.setAttribute('style', 'width:min(680px,92vw);max-height:86vh;display:flex;flex-direction:column;background:#1e1f22;border:1px solid #3c3f45;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.55);overflow:hidden')

  const header = document.createElement('div')
  header.setAttribute('style', 'padding:14px 16px;border-bottom:1px solid #2c2e33')

  const title = document.createElement('div')
  title.textContent = 'Hotkeys for this site'
  title.setAttribute('style', 'font-size:16px;font-weight:600')

  const host = document.createElement('div')
  host.textContent = window.location.host
  host.setAttribute('style', 'color:#9aa0a6;margin-top:2px')

  const note = document.createElement('div')
  note.textContent = 'Changes apply only to this site. Other sites keep the global hotkeys.'
  note.setAttribute('style', 'color:#9aa0a6;margin-top:6px;font-size:12px')

  header.appendChild(title)
  header.appendChild(host)
  header.appendChild(note)

  const listBox = document.createElement('div')
  listBox.setAttribute('style', 'overflow:auto;padding:4px 0')

  const footer = document.createElement('div')
  footer.setAttribute('style', 'display:flex;gap:8px;padding:12px 16px;border-top:1px solid #2c2e33;align-items:center')

  const restoreBtn = makeButton('Restore global hotkeys', () => {
    try {
      window.localStorage.removeItem(configManager.getConfKeyName('hotkeys'))
    } catch (e) {}
    window.location.reload()
  })
  restoreBtn.style.marginRight = 'auto'

  const closeBtn = makeButton('Close', close)

  const saveBtn = makeButton('Save', () => {
    if (!configManager.setLocalStorage('hotkeys', cleanHotkeys(hotkeys))) {
      window.alert('Could not save. localStorage is not available on this page.')
      return
    }
    window.location.reload()
  })
  saveBtn.setAttribute('style', 'padding:4px 10px;border:1px solid #3f6ad8;border-radius:6px;background:#3f6ad8;color:#fff;cursor:pointer;font:inherit;white-space:nowrap')

  footer.appendChild(restoreBtn)
  footer.appendChild(closeBtn)
  footer.appendChild(saveBtn)

  function render () {
    listBox.textContent = ''

    if (!hotkeys.length) {
      const empty = document.createElement('div')
      empty.textContent = 'No hotkeys found.'
      empty.setAttribute('style', 'padding:16px;color:#9aa0a6')
      listBox.appendChild(empty)
      return
    }

    hotkeys.forEach((item, index) => {
      const row = document.createElement('div')
      row.setAttribute('style', 'display:flex;gap:10px;align-items:center;padding:7px 16px;border-top:1px solid #26282c' + (item.disabled ? ';opacity:.5' : ''))

      const desc = document.createElement('div')
      desc.textContent = item.desc || item.command || ''
      desc.setAttribute('style', 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap')

      const keyBox = document.createElement('code')
      keyBox.textContent = captureIndex === index ? 'Press keys...' : (item.key || '')
      keyBox.setAttribute('style', 'min-width:120px;text-align:center;padding:2px 8px;border-radius:4px;background:#26282c;color:' + (captureIndex === index ? '#ffd166' : '#9fd3ff'))

      row.appendChild(desc)
      row.appendChild(keyBox)
      row.appendChild(makeButton('Change', () => {
        captureIndex = index
        render()
      }))
      row.appendChild(makeButton(item.disabled ? 'Enable' : 'Disable', () => {
        item.disabled = !item.disabled
        render()
      }))

      listBox.appendChild(row)
    })
  }

  function onKeydown (event) {
    /* Swallow keys while the panel is open so the player hotkeys do not act in the background */
    event.preventDefault()
    event.stopPropagation()

    if (captureIndex !== null) {
      if (event.key === 'Escape') {
        captureIndex = null
        render()
        return
      }

      const hotkey = hotkeyFromEvent(event)
      if (hotkey) {
        hotkeys[captureIndex].key = hotkey
        captureIndex = null
        render()
      }
      return
    }

    if (event.key === 'Escape') { close() }
  }

  function close () {
    window.removeEventListener('keydown', onKeydown, true)
    overlay.remove()
  }

  overlay.addEventListener('click', event => {
    if (event.target === overlay) { close() }
  })

  window.addEventListener('keydown', onKeydown, true)

  restoreBtn.style.display = hasLocalOverride() ? '' : 'none'

  panel.appendChild(header)
  panel.appendChild(listBox)
  panel.appendChild(footer)
  overlay.appendChild(panel)
  document.body.appendChild(overlay)

  render()
}
