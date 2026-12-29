import type { PropDef, PropId, VenueDef, VenueId } from './types';

const MINUTE = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;

export const SITE_NAME = '一念';
export const SITE_TAGLINE = '把心愿，轻轻放下。';

export const CORE_FREE_COPY =
  '静坐、三拜、三叩首、跪祷、祷告、祈愿、三息、放下——全部永久免费，不设次数或功能锁。';

export const DISCLAIMER =
  '一念是一个文化创意与静心互动小站，不属于任何宗教团体，不提供真实宗教服务、宗教捐赠或线上法事。所有虚拟香烛、心愿符等均为动画互动道具，不代表宗教法器，也不承诺任何现实功效。请量力而行；核心祈愿与静心练习永久免费。';

export const DEMO_NOTICE =
  '当前为体验版：点亮流程为模拟演示，不会真实扣款。';

export const FREE_INCENSE: Omit<PropDef, 'description'> = {
  id: 'free-incense',
  name: '清香一炷',
  price: 0,
  priceText: '免费',
  durationMs: 3 * MINUTE,
  durationLabel: '约 3 分钟',
  actionLabel: '取一炷清香',
  icon: 'incense',
  animation: 'incense',
  free: true,
  sheetNote: '每次可免费点燃，不设次数限制。',
};

const STEPS = [
  {
    no: '01',
    title: '入一境',
    copy: '挑一个场景，不必准备什么。',
  },
  {
    no: '02',
    title: '做一件事',
    copy: '静坐、俯身或祷告，跟着提示就好。',
  },
  {
    no: '03',
    title: '留一句愿',
    copy: '默认只存在这台设备，也可以不保存。',
  },
];

const PRINCIPLES = [
  {
    mark: '静',
    title: '安静优先',
    copy: '没有弹窗广告，没有公开许愿墙，不催你分享。这里只需要你按自己的节奏待一会儿。',
  },
  {
    mark: '敬',
    title: '尊重每一种信仰',
    copy: '佛寺、道观、礼拜堂与无宗派的静心室，都只是克制、概括的文化场景。它们不代表任何宗教团体，也欢迎没有信仰的人。',
  },
  {
    mark: '诚',
    title: '不消费信仰',
    copy: '虚拟小物只作氛围互动，不卖功效，不按金额排列心愿，不做排行榜。没有“多花钱就更灵”这回事。',
  },
  {
    mark: '私',
    title: '你的心愿属于你',
    copy: '无需登录、无需手机号。心愿与练习记录只保存在当前浏览器，不上传、不公开，随时可以删除。',
  },
];

const PRICE_LADDER = [
  {
    price: '¥0',
    label: '所有核心体验',
    items: '静坐 · 三拜 · 三叩首 · 跪祷 · 祷告 · 祈愿 · 三息 · 放下',
    featured: true,
  },
  {
    price: '¥1',
    label: '一缕香，一支烛',
    items: '沉香一缕 · 祈祷烛',
  },
  {
    price: '¥2',
    label: '一张符，一盏灯',
    items: '心愿符 · 莲花灯 · 百合花 · 河灯',
  },
  {
    price: '¥3',
    label: '一盏长明灯',
    items: '长明灯 · 点亮 7 天',
  },
];

const VENUES: VenueDef[] = [
  {
    id: 'temple',
    order: '壹',
    latin: 'TEMPLE',
    name: '佛寺',
    title: '听钟',
    tag: '汉传佛教文化场景',
    cardLine: '古寺 · 听钟 · 观心',
    quote: '钟声未起，心已先静。',
    description:
      '暮色落在古寺的檐角。炉中香烟袅袅，钟声还没有响。你可以在蒲团上坐一会儿，合十俯身，或写下不愿对人说起的牵挂。',
    sceneCaption: '暮色 · 古寺 · 香炉',
    propEntry: {
      label: '添一缕香',
      sub: '清香免费 · 沉香 ¥1 起',
      icon: 'incense',
    },
    propSheet: {
      title: '为古寺添一缕香',
      subtitle: '清香可免费自取；其余小物是可有可无的虚拟心意，量力而行。',
    },
    rituals: [
      {
        id: 'sit',
        label: '静坐',
        hint: '随息而坐，1 分钟也好',
        icon: 'sit',
        config: {
          heading: '听钟之前，先听呼吸',
          lead: '不必盘腿，坐着或靠着都可以。跟着圆圈：吸气时它慢慢张开，呼气时它慢慢收拢。',
          buttonLabel: '开始静坐',
          durations: [60, 180, 300],
          doneTitle: '这一坐，已安住。',
          doneCopy: '钟声未起，心已先静。谢谢你，把这一段留给自己。',
          doneCopyShort: '停在这里也很好。下一次，等心准备好了再坐。',
        },
      },
      {
        id: 'bow',
        label: '三拜',
        hint: '按住圆印，缓缓俯身三次',
        icon: 'hands',
        config: {
          style: 'bow',
          heading: '缓缓俯身，三次为礼',
          lead: '不必着急。按住下方圆印，等光环走完一周，再缓缓起身；静一静，再拜下一次。',
          holdMs: 2800,
          buttonLabels: ['按住 · 一拜', '按住 · 二拜', '按住 · 三拜'],
          centerMarks: ['一拜', '二拜', '三拜'],
          prompts: ['第一拜 · 放下杂念', '第二拜 · 安顿此心', '第三拜 · 起身向前'],
          progressLabels: ['一拜 · 已起身', '二拜 · 已起身', '三拜 · 礼毕'],
          doneTitle: '三拜已毕',
          doneCopy: '礼毕，身已起，心也安了一些。',
          againLabel: '再拜一次',
        },
      },
      {
        id: 'pray',
        label: '祈愿',
        hint: '写一句心愿，只留给自己',
        icon: 'quill',
        config: {
          heading: '供一句心愿',
          lead: '把想说的话写下来。不必完整，也不必给任何人看。',
          inputLabel: '写下你的心愿',
          placeholder: '愿家人平安，愿自己从容……',
          chips: [
            '愿家人平安',
            '愿自己从容',
            '愿所念之人顺遂',
            '愿世界少一些纷争',
          ],
          submitLabel: '安放这份心愿',
          doneTitle: '心愿已安放',
          doneCopy: '不必急着得到答案。此刻，你认真许过愿。',
        },
      },
    ],
    props: [
      {
        ...FREE_INCENSE,
        description: '三支清香，一炷轻烟。只是安安静静地陪着你。',
      },
      {
        id: 'premium-incense',
        name: '沉香一缕',
        price: 1,
        priceText: '¥1',
        durationMs: 5 * MINUTE,
        durationLabel: '约 5 分钟',
        description:
          '三支沉香，烟更长、光更暖。添一份香火，也支持小站继续安静地开着。',
        actionLabel: '请一缕',
        icon: 'incense',
        animation: 'premium-incense',
        badge: '一缕烟',
      },
      {
        id: 'lotus-lamp',
        name: '莲花灯',
        price: 2,
        priceText: '¥2',
        durationMs: 7 * DAY,
        durationLabel: '点亮 7 天',
        description:
          '在虚拟的殿前点亮一盏莲花灯，七天内每次回来，都能看见它亮着。',
        actionLabel: '点一盏',
        icon: 'lotusLamp',
        animation: 'lotus-lamp',
        badge: '七日灯',
      },
    ],
  },
  {
    id: 'tao',
    order: '贰',
    latin: 'TAO',
    name: '道观',
    title: '问云',
    tag: '道教文化场景',
    cardLine: '青峰 · 问云 · 吐纳',
    quote: '云来云往，且坐一会儿。',
    description:
      '云从山门漫进来，松风穿过石阶。这里没有催促，打一坐，行三礼，或写一句心愿给山风。',
    sceneCaption: '月出 · 山门 · 炉烟',
    propEntry: {
      label: '寄一缕愿',
      sub: '清香免费 · 心愿符 ¥2',
      icon: 'talisman',
    },
    propSheet: {
      title: '山中的一点心意',
      subtitle: '打坐、三叩首与祈愿永久免费；清香与虚拟小物随心取用。',
    },
    rituals: [
      {
        id: 'sit',
        label: '打坐',
        hint: '吐纳之间，听一会儿松风',
        icon: 'sit',
        config: {
          heading: '松肩，垂目，听风',
          lead: '不必盘腿，也不必刻意放空。跟着圆圈，一呼一吸就好。',
          buttonLabel: '开始打坐',
          durations: [60, 180, 300],
          doneTitle: '一起一落，皆是吐纳。',
          doneCopy: '山风还在，你也在。',
          doneCopyShort: '停在这里也很好。山风会等你下一次来。',
        },
      },
      {
        id: 'bow',
        label: '三叩首',
        hint: '按住圆印，缓缓俯身三次',
        icon: 'hands',
        config: {
          style: 'bow',
          heading: '三叩首，安顿此心',
          lead: '山风很轻，不必赶。按住圆印，缓缓俯身，静一静，再三叩。',
          holdMs: 2800,
          buttonLabels: ['按住 · 一叩首', '按住 · 二叩首', '按住 · 三叩首'],
          centerMarks: ['一叩', '二叩', '三叩'],
          prompts: ['一叩 · 放下杂念', '二叩 · 安顿此心', '三叩 · 起身向前'],
          progressLabels: ['一叩 · 已起身', '二叩 · 已起身', '三叩 · 礼毕'],
          doneTitle: '三叩已毕',
          doneCopy: '起身时，山还是山，你已静了一点。',
          againLabel: '再叩一次',
        },
      },
      {
        id: 'pray',
        label: '祈愿',
        hint: '写一句心愿，交给山风',
        icon: 'quill',
        config: {
          heading: '写一句心愿',
          lead: '把它写在风里，或只是写给自己。山不说话，但你可以说。',
          inputLabel: '写下你的心愿',
          placeholder: '愿此心清静，愿所念之人安稳……',
          chips: ['愿此心清静', '愿所念之人安稳', '愿前路从容', '愿四时平安'],
          submitLabel: '交给山风',
          doneTitle: '风已听见',
          doneCopy: '剩下的，交给时间。',
        },
      },
    ],
    props: [
      {
        ...FREE_INCENSE,
        description: '一炷清香，随风散开。不打坐、不许愿，也可以只是点一炷香。',
      },
      {
        id: 'wish-talisman',
        name: '心愿符',
        price: 2,
        priceText: '¥2',
        durationMs: 0,
        durationLabel: '一次 · 化烟',
        description:
          '写一句心愿，看它随烟散去。一份用来表达与放下的虚拟心愿笺，并非宗教法器。',
        actionLabel: '写一张',
        icon: 'talisman',
        animation: 'talisman',
        oneTime: true,
        badge: '化烟',
        sheetNote: '购买后填写心愿。此道具为文化创意互动，不是真实符箓。',
      },
      {
        id: 'long-life-lamp',
        name: '长明灯',
        price: 3,
        priceText: '¥3',
        durationMs: 7 * DAY,
        durationLabel: '点亮 7 天',
        description:
          '在虚拟的山窗下点一盏长明灯，七天内每次回来，都能看见它亮着。',
        actionLabel: '点一盏',
        icon: 'lantern',
        animation: 'long-life-lamp',
        badge: '七日灯',
      },
    ],
  },
  {
    id: 'church',
    order: '叁',
    latin: 'CHAPEL',
    name: '教堂',
    title: '沐光',
    tag: '基督宗教文化场景',
    cardLine: '彩窗 · 沐光 · 祷告',
    quote: '在光里，安静地说说话。',
    description:
      '暮光穿过彩窗，落在空着的长椅上。你可以静默、跪下祷告，或把心里的话轻轻说出来。无论是否熟悉祷告，都可以按自己的方式停留。',
    sceneCaption: '暮光 · 彩窗 · 长椅',
    propEntry: {
      label: '点一盏烛',
      sub: '祈祷烛 ¥1 · 百合花 ¥2',
      icon: 'candle',
    },
    propSheet: {
      title: '留一点光在堂里',
      subtitle: '静默、跪祷与祷告永久免费；烛与花只是可有可无的虚拟心意。',
    },
    rituals: [
      {
        id: 'sit',
        label: '静默',
        hint: '在光里，安静地坐一会儿',
        icon: 'sit',
        config: {
          heading: '在光里，坐一会儿',
          lead: '找一个舒服的姿势，坐着或靠着都可以。跟着圆圈，慢慢呼吸。',
          buttonLabel: '开始静默',
          durations: [60, 180, 300],
          doneTitle: '静默已毕',
          doneCopy: '谢谢你，在光里留了这一段安静。',
          doneCopyShort: '停在这里也很好。光会一直在。',
        },
      },
      {
        id: 'kneel',
        label: '跪祷',
        hint: '按住光印，俯身安静祷告',
        icon: 'cross',
        config: {
          style: 'kneel',
          heading: '在光里，跪下祷告',
          lead: '不必说很多话。按住光印，缓缓俯身；静一静，再开始下一次祷告。',
          holdMs: 3000,
          buttonLabels: ['按住 · 安静', '按住 · 交托', '按住 · 感恩'],
          centerMarks: ['安静', '交托', '感恩'],
          prompts: ['安静 · 把心放慢', '交托 · 把牵挂放下', '感恩 · 记住此刻的光'],
          progressLabels: ['安静 · 静默片刻', '交托 · 静默片刻', '感恩 · 静默片刻'],
          doneTitle: '跪祷已毕',
          doneCopy: '愿你在光里，得享这一刻的安稳。',
          againLabel: '再跪祷一次',
        },
      },
      {
        id: 'pray',
        label: '祷告',
        hint: '把牵挂轻轻说出来，不必动听',
        icon: 'quill',
        config: {
          heading: '安静祷告',
          lead: '不必说得动听。把心里的话，轻轻说出来就好。你可以按自己的方式祷告，也可以只是写下想说的话。',
          inputLabel: '写下你的祷告',
          placeholder: '把心里的话，轻轻说出来……',
          chips: [
            '为家人求平安',
            '为正在经历困难的人',
            '为自己的心求安稳',
            '为此刻所拥有的感恩',
          ],
          submitLabel: '安静片刻',
          doneTitle: '愿你在光里安稳',
          doneCopy: '无论你此刻身处何地，愿你被温柔以待。',
        },
      },
    ],
    props: [
      {
        id: 'prayer-candle',
        name: '祈祷烛',
        price: 1,
        priceText: '¥1',
        durationMs: 24 * HOUR,
        durationLabel: '点亮 24 小时',
        description:
          '在虚拟的堂前点亮一支祈祷烛，二十四小时内每次回来，都能看见它亮着。',
        actionLabel: '点一支',
        icon: 'candle',
        animation: 'prayer-candle',
        badge: '一日光',
      },
      {
        id: 'lily',
        name: '百合花',
        price: 2,
        priceText: '¥2',
        durationMs: 7 * DAY,
        durationLabel: '摆放 7 天',
        description:
          '在虚拟的祭台前摆一束百合，七天内每次回来，都能看见它安静地开着。',
        actionLabel: '献一束',
        icon: 'lily',
        animation: 'lily',
        badge: '七日花',
      },
    ],
  },
  {
    id: 'quiet',
    order: '肆',
    latin: 'STILL',
    name: '静心室',
    title: '一息',
    tag: '无宗派 · 静心空间',
    cardLine: '远山 · 一息 · 放下',
    quote: '不必有答案，坐一会儿就好。',
    description:
      '一湖静水，几重远山。这里不属于任何宗教，也没有必须完成的动作。坐一会儿，呼吸三次，或者把一件挂心的事写下来，再松开手。',
    sceneCaption: '远山 · 静水 · 一叶灯',
    propEntry: {
      label: '放一盏河灯',
      sub: '河灯 ¥2 · 七日光景',
      icon: 'riverLantern',
    },
    propSheet: {
      title: '水面的一点微光',
      subtitle: '静坐、三息与放下永久免费；河灯只是可有可无的纪念。',
    },
    rituals: [
      {
        id: 'sit',
        label: '静坐',
        hint: '跟着呼吸，坐 1、3 或 5 分钟',
        icon: 'sit',
        config: {
          heading: '把注意力，带回呼吸',
          lead: '不用盘腿，也不用清空大脑。找一个舒服的姿势，跟着圆圈，一呼一吸。',
          buttonLabel: '开始静坐',
          durations: [60, 180, 300],
          doneTitle: '这一坐，已安住。',
          doneCopy: '什么也没有发生，也很好。',
          doneCopyShort: '停在这里也很好。下一次，等心准备好了再坐。',
        },
      },
      {
        id: 'breath',
        label: '三息',
        hint: '三次深呼吸，给自己一分钟',
        icon: 'breath',
        config: {
          heading: '三次呼吸，回到此刻',
          lead: '不用改变什么。只是跟着圆圈，慢慢吸气，慢慢呼气。三次就好。',
          buttonLabel: '开始三息',
          cycles: 3,
          inhale: 4,
          exhale: 6,
          doneTitle: '三息已毕',
          doneCopy: '此刻，你在这里。',
        },
      },
      {
        id: 'pray',
        label: '放下',
        hint: '写一句想放下的话，再轻轻松开',
        icon: 'quill',
        config: {
          heading: '写一句想放下的话',
          lead: '不用解决它，只是先把它放在这里。写完，再轻轻松开。',
          inputLabel: '写下想放下的事',
          placeholder: '先把那件一直挂在心上的事，放在这里……',
          chips: [
            '这件事，我先放一放',
            '愿我今晚睡个好觉',
            '愿我不再苛责自己',
            '明天的事，明天再说',
          ],
          submitLabel: '轻轻放下',
          doneTitle: '先放在这里吧',
          doneCopy: '你不必现在就释怀。愿意松一松手，已经很好了。',
        },
      },
    ],
    props: [
      {
        id: 'river-lantern',
        name: '河灯',
        price: 2,
        priceText: '¥2',
        durationMs: 7 * DAY,
        durationLabel: '漂流 7 天',
        description:
          '在虚拟的湖面放一盏河灯，七天内每次回来，都能看见它漂在水上。',
        actionLabel: '放一盏',
        icon: 'riverLantern',
        animation: 'river-lantern',
        badge: '七日灯',
      },
    ],
  },
];

export const VENUE_LIST: VenueDef[] = VENUES;

export function getVenue(id: VenueId): VenueDef {
  const venue = VENUES.find((item) => item.id === id);
  if (!venue) throw new Error(`Unknown venue: ${id}`);
  return venue;
}

export function getProp(venueId: VenueId, propId: PropId): PropDef {
  const prop = getVenue(venueId).props.find((item) => item.id === propId);
  if (!prop) throw new Error(`Unknown prop ${propId} in venue ${venueId}`);
  return prop;
}

export function isVenueId(value: string): value is VenueId {
  return VENUES.some((venue) => venue.id === value);
}

export function isPropId(value: string): value is PropId {
  return VENUES.some((venue) => venue.props.some((prop) => prop.id === value));
}

export { STEPS, PRINCIPLES, PRICE_LADDER };
