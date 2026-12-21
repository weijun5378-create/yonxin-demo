import Arrow from './Arrow.jsx';
import React from 'react';

const A = import.meta.env.BASE_URL + 'assets/';

export default function FeaturedProduct({lang, localize, onView}) {
  return localize(
    <section className="featured wrap">
      <div className="productStage">
      <img src={A+'motor.png'} alt="样册中的 YX35S 管状电机"/>
      <small>YONGXIN · YX35S</small>
      </div>
      <div className="featureCopy">
      <p className="eyebrow">精选产品 / FEATURED</p>
      <h2 className="modelName">YX35S</h2>
      <div className="greenRule"/>
      <h3>Φ35 管状电机</h3>
      <p className="featureLead">机械限位 · 紧凑设计</p>
      <p className="muted">以紧凑结构融入卷帘、斑马帘、天窗帘与投影幕。机械限位开关搭配外置开关或接收器，满足不同控制需求。</p>
      <div className="specs">
      <div>
      <small>电源规格</small>
      <strong>230V / 50Hz</strong>
      </div>
      <div>
      <small>防护等级</small>
      <strong>IP44</strong>
      </div>
      </div>
      <button className="button" onClick={onView}>查看产品参数 <Arrow kind="right"/>
      </button>
      </div>
      </section>,
    lang
  );
}
