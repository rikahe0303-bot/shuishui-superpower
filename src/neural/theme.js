// 配色与素材路径：粉蓝暮色 + 珠光光球 + 发光水母；点缀为樱花粉、冰蓝与淡紫。只放颜色与素材，不含交互。
import {asset} from '../config';

export const T = {
  kinds: {core: '#ffd1ed', folder: '#f8bfe3', post: '#efb6e3', note: '#bddfff', idea: '#ffcee9', draft: '#b9e7ff', concept: '#e1d6ff', tag: '#b8c7ec', ghost: '#9293bc'},
  modules: {
    works: {color: '#f4bce9', filter: 'hue-rotate(260deg) saturate(1.25) brightness(.98)'},
    concepts: {color: '#ded4ff', filter: 'hue-rotate(220deg) saturate(1.05) brightness(.98)'},
    methods: {color: '#b5e4ff', filter: 'hue-rotate(160deg) saturate(1.2) brightness(.98)'},
    ideas: {color: '#ffd0e8', filter: 'hue-rotate(290deg) saturate(1.2) brightness(.98)'},
    drafts: {color: '#bceaff', filter: 'hue-rotate(175deg) saturate(1.2) brightness(.98)'}
  },
  media: {orb: asset('media/orb.mp4'), orbPoster: asset('media/orb.jpg'), jelly: asset('media/jellyfish.mp4'), jellyPoster: asset('media/jellyfish.jpg')},
  pulse: {out: ['#fffaf0', '#ffd0ec'], in: ['#ffffff', '#b7e3ff']},
  ring: ['#ffd1ed', '#b8e8ff'],
  logo: ['#a2b9ed', '#e3d6ff', '#ffd1ed', '#efa8d5'],
  mini: {glow0: '#ffffff', core: '#d8ceff', dot: '#f2f4f5', mutual: '#ffd0ec', pulseOut: '#ffffff', pulseIn: '#b7e3ff'},
  dust: ['255,225,248', '255,184,228', '172,217,255', '255,255,255'],
  canvas: {additive: true, mutual: '255,186,225', mutualIn: '183,224,255', wiki: '188,221,255', link: '211,198,245', pulseOne: '180,226,255', label: '#f8efff', spark: ['172,217,255', '225,205,255', '255,218,246'], glow: '66', light: '#ffffff'}
  };
