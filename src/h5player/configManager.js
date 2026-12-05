import { getPageWindow } from './helper'
import ConfigManager from '../libs/monkey/configManager'

const configManager = new ConfigManager({
  prefix: '_h5player_',
  config: {
    enable: true,
    media: {
      autoPlay: false,
      playbackRate: 1,
      volume: 1,

      /* 最后一次设定的播放速度，默认1.5 */
      lastPlaybackRate: 1.5,

      /* 是否允许存储播放进度 */
      allowRestorePlayProgress: {

      },
      /* 视频播放进度映射表 */
      progress: {}
    },
    enableHotkeys: true,
    hotkeys: [
      {
        desc: 'Toggle web fullscreen',
        key: 'shift+enter',
        command: 'setWebFullScreen',
        /* 如需禁用快捷键，将disabled设为true */
        disabled: false
      },
      {
        desc: 'Toggle fullscreen',
        key: 'enter',
        command: 'setFullScreen'
      },
      {
        desc: 'Toggle picture-in-picture',
        key: 'shift+p',
        command: 'togglePictureInPicture'
      },
      {
        desc: 'Capture screenshot',
        key: 'shift+s',
        command: 'capture'
      },
      {
        desc: 'Toggle restore playback progress',
        key: 'shift+r',
        command: 'switchRestorePlayProgressStatus'
      },
      {
        desc: 'Flip vertically',
        key: 'shift+m',
        command: 'setMirror',
        args: [true]
      },
      {
        desc: 'Flip horizontally',
        key: 'm',
        command: 'setMirror'
      },
      {
        desc: 'Download media (experimental)',
        key: 'shift+d',
        command: 'mediaDownload'
      },
      {
        desc: 'Scale down -0.05',
        key: 'shift+x',
        command: 'setScaleDown',
        args: -0.05
      },
      {
        desc: 'Scale up +0.05',
        key: 'shift+c',
        command: 'setScaleUp',
        args: 0.05
      },
      {
        desc: 'Reset transform',
        key: 'shift+z',
        command: 'resetTransform'
      },
      {
        desc: 'Move right 10px',
        key: 'shift+arrowright',
        command: 'setTranslateRight',
        args: 10
      },
      {
        desc: 'Move left 10px',
        key: 'shift+arrowleft',
        command: 'setTranslateLeft',
        args: -10
      },
      {
        desc: 'Move up 10px',
        key: 'shift+arrowup',
        command: 'setTranslateUp',
        args: 10
      },
      {
        desc: 'Move down 10px',
        key: 'shift+arrowdown',
        command: 'setTranslateDown',
        args: -10
      },
      {
        desc: 'Seek forward 5s',
        key: 'arrowright',
        command: 'setCurrentTimeUp',
        args: 5
      },
      {
        desc: 'Seek backward 5s',
        key: 'arrowleft',
        command: 'setCurrentTimeDown',
        args: -5
      },
      {
        desc: 'Seek forward 30s',
        key: 'ctrl+arrowright',
        command: 'setCurrentTimeUp',
        args: [30]
      },
      {
        desc: 'Seek backward 30s',
        key: 'ctrl+arrowleft',
        command: 'setCurrentTimeDown',
        args: [-30]
      },
      {
        desc: 'Volume up 5%',
        key: 'arrowup',
        command: 'setVolumeUp',
        args: [0.05]
      },
      {
        desc: 'Volume down 5%',
        key: 'arrowdown',
        command: 'setVolumeDown',
        args: [-0.05]
      },
      {
        desc: 'Volume up 20%',
        key: 'ctrl+arrowup',
        command: 'setVolumeUp',
        args: [0.2]
      },
      {
        desc: 'Volume down 20%',
        key: 'ctrl+arrowdown',
        command: 'setVolumeDown',
        args: [-0.2]
      },
      {
        desc: 'Toggle play/pause',
        key: 'space',
        command: 'switchPlayStatus'
      },
      {
        desc: 'Play slower',
        key: 'x',
        command: 'setPlaybackRateDown',
        args: -0.1
      },
      {
        desc: 'Play faster',
        key: 'c',
        command: 'setPlaybackRateUp',
        args: 0.1
      },
      {
        desc: 'Reset playback speed',
        key: 'z',
        command: 'resetPlaybackRate'
      },
      {
        desc: 'Set speed 1x',
        key: 'Digit1',
        command: 'setPlaybackRatePlus',
        args: 1
      },
      {
        desc: 'Set speed 1x',
        key: 'Numpad1',
        command: 'setPlaybackRatePlus',
        args: 1
      },
      {
        desc: 'Set speed 2x',
        key: 'Digit2',
        command: 'setPlaybackRatePlus',
        args: 2
      },
      {
        desc: 'Set speed 2x',
        key: 'Numpad2',
        command: 'setPlaybackRatePlus',
        args: 2
      },
      {
        desc: 'Set speed 3x',
        key: 'Digit3',
        command: 'setPlaybackRatePlus',
        args: 3
      },
      {
        desc: 'Set speed 3x',
        key: 'Numpad3',
        command: 'setPlaybackRatePlus',
        args: 3
      },
      {
        desc: 'Set speed 4x',
        key: 'Digit4',
        command: 'setPlaybackRatePlus',
        args: 4
      },
      {
        desc: 'Set speed 4x',
        key: 'Numpad4',
        command: 'setPlaybackRatePlus',
        args: 4
      },
      {
        desc: 'Next frame',
        key: 'F',
        command: 'freezeFrame',
        args: 1
      },
      {
        desc: 'Previous frame',
        key: 'D',
        command: 'freezeFrame',
        args: -1
      },
      {
        desc: 'Increase brightness',
        key: 'E',
        command: 'setBrightnessUp'
      },
      {
        desc: 'Decrease brightness',
        key: 'W',
        command: 'setBrightnessDown'
      },
      {
        desc: 'Increase contrast',
        key: 'T',
        command: 'setContrastUp'
      },
      {
        desc: 'Decrease contrast',
        key: 'R',
        command: 'setContrastDown'
      },
      {
        desc: 'Increase saturation',
        key: 'U',
        command: 'setSaturationUp'
      },
      {
        desc: 'Decrease saturation',
        key: 'Y',
        command: 'setSaturationDown'
      },
      {
        desc: 'Increase hue',
        key: 'O',
        command: 'setHueUp'
      },
      {
        desc: 'Decrease hue',
        key: 'I',
        command: 'setHueDown'
      },
      {
        desc: 'Increase blur 1px',
        key: 'K',
        command: 'setBlurUp'
      },
      {
        desc: 'Decrease blur 1px',
        key: 'J',
        command: 'setBlurDown'
      },
      {
        desc: 'Reset filters',
        key: 'Q',
        command: 'resetFilterAndTransform'
      },
      {
        desc: 'Rotate 90°',
        key: 'S',
        command: 'setRotate'
      },
      {
        desc: 'Play next episode',
        key: 'N',
        command: 'setNextVideo'
      },
      {
        desc: 'Insert debugger breakpoint',
        key: 'ctrl+shift+alt+d',
        command: 'debuggerNow'
      },
      {
        desc: 'Run JS script',
        key: 'ctrl+j ctrl+s',
        command: () => {
          alert('自定义JS脚本')
        },
        when: ''
      }
    ],
    mouse: {
      enable: false,
      /* 长按多久响应鼠标长按事件 */
      longPressTime: 600
    },
    ui: {
      enable: false,
      alwaysShow: false,

      /* UI模块的相关配置 */
      mod: {
        /* 默认禁用推荐模块 */
        recommend: {
          enable: false
        }
      }
    },
    download: {
      enable: true
    },
    enhance: {
      /* 不禁用默认的调速逻辑，则在多个视频切换时，速度很容易被重置，所以该选项默认开启 */
      blockSetPlaybackRate: true,

      blockSetCurrentTime: false,
      blockSetVolume: false,
      allowExperimentFeatures: false,
      allowExternalCustomConfiguration: false,
      /* 是否开启音量增益功能 */
      allowAcousticGain: false,
      /* 是否开启跨域控制 */
      allowCrossOriginControl: true,
      unfoldMenu: false
    },
    language: 'auto',
    debug: false,
    blacklist: {
      /**
       * url黑名单，在这些url下面禁止运行h5player脚本
       * 以适应一些难以排查、或难以通一兼容的页面，但又不希望对整个网站进行禁用的情况
       * 例如：B站首页
       */
      urls: [
        'https://www.bilibili.com/'
      ],
      domains: [
        'challenges.cloudflare.com'
      ]
    }
  }
})

/* Hotkey descriptions saved by older configs are Chinese; map them to the English defaults by command + args */
const defaultHotkeys = configManager.opts.config.hotkeys.map(item => ({ desc: item.desc, command: item.command, args: item.args }))

export function hotkeyLabel (item) {
  if (!item || !/[一-鿿]/.test(item.desc || '')) { return item && item.desc }
  const match = defaultHotkeys.find(def => def.command === item.command && JSON.stringify(def.args) === JSON.stringify(item.args)) ||
    defaultHotkeys.find(def => def.key === item.key)
  return match ? match.desc : item.desc
}

async function initUiConfigManager () {
  const isUiConfigPage = location.href.indexOf('h5player.anzz.top/tools/json-editor') > -1 || location.href.indexOf('h5player.anzz.site/tools/json-editor') > -1
  const isUiConfigMode = location.href.indexOf('saveHandlerName=saveH5PlayerConfig') > -1
  if (!isUiConfigPage || !isUiConfigMode) return

  function init (pageWindow) {
    const config = JSON.parse(JSON.stringify(configManager.getConfObj()))
    delete config.recommendList
    if (Array.isArray(config.hotkeys)) {
      /* 给hotkeys的各自项添加disabled选项，以便在界面侧可以快速禁用或启用某个项 */
      config.hotkeys.forEach(item => {
        item.desc = hotkeyLabel(item) || item.desc
        if (item.disabled === undefined) {
          item.disabled = false
        }
      })
    }

    pageWindow.jsonEditor.set(config)

    // pageWindow.jsonEditor.collapseAll()
    pageWindow.jsonEditor.expandAll && pageWindow.jsonEditor.expandAll()

    pageWindow.saveH5PlayerConfig = function (editor) {
      try {
        const defConfig = configManager.getConfObj()
        const newConfig = editor.get()
        newConfig.recommendList = defConfig.recommendList || []
        configManager.setGlobalStorageByObj(newConfig)
        alert('配置已更新')
      } catch (e) {
        alert(`配置格式异常，保存失败：${e}`)
      }
    }
  }

  let checkCount = 0
  function checkJSONEditor (pageWindow) {
    /* The JSONEditor library exists before main.js creates the editor instance */
    if (!pageWindow.jsonEditor || typeof pageWindow.jsonEditor.set !== 'function') {
      if (checkCount < 30) {
        setTimeout(() => {
          checkCount++
          checkJSONEditor(pageWindow)
        }, 200)
      }

      return
    }

    init(pageWindow)
  }

  const pageWindow = await getPageWindow()

  if (!pageWindow) {
    return
  }

  checkJSONEditor(pageWindow)
}
initUiConfigManager()

export default configManager
