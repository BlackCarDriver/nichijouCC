import { images } from '../config/assets'

/**
 * 首页场景的独立图层。后续接入 Live2D 时，只需替换对应图层或叠加画布。
 */
export default function SceneStage() {
  return (
    <div className="scene-stage">
      <img
        className="layer outside-layer"
        data-layer="outside"
        src={images.outside}
        alt="樱花盛开的校园与教学楼"
      />
      <img
        className="layer classroom-layer"
        data-layer="classroom-window-wall"
        src={images.classroomShell}
        alt=""
        aria-hidden="true"
      />
      <img
        className="layer character-mai"
        data-layer="character-mai"
        src={images.mai}
        width={651}
        height={1282}
        alt="水上麻衣站在窗边看书"
      />
      <div className="layer seated-layer" aria-label="坐在课桌前的蓝发与棕发少女">
        <img
          className="seated-girl seated-girl--blue"
          data-layer="character-blue-desk"
          src={images.blueDesk}
          width={594}
          height={624}
          alt="蓝发少女坐在课桌前"
        />
        <img
          className="seated-girl seated-girl--brown"
          data-layer="character-brown-desk"
          src={images.brownDesk}
          width={579}
          height={661}
          alt="棕发少女坐在课桌前"
        />
      </div>
      <img
        className="layer character-main"
        data-layer="character-main"
        src={images.mainCharacter}
        alt="黑发少女伸手指向窗外"
      />
      <img
        className="layer character-cat"
        data-layer="character-cat"
        src={images.cat}
        alt="系着红围巾的黑猫"
      />
    </div>
  )
}
