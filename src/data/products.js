import sofa from '../assets/images/sofa-nord.jpg';
import armchair from '../assets/images/armchair-bergen.jpg';
import table from '../assets/images/table-fjord.jpg';
import bed from '../assets/images/bed-scandi.jpg';
import dresser from '../assets/images/dresser-elba.jpg';
import shelf from '../assets/images/shelf-vega.jpg';

// categories: popular — «Популярные», new — «Новинки».
export const PRODUCTS = [
    {
        id: 1,
        name: 'Диван «Честер»',
        label: 'Диваны',
        badge: 'Хит продаж',
        categories: ['popular'],
        price: 64900,
        image: sofa,
        alt: 'Трёхместный диван «Честер» с глубокой стёжкой в розовом велюре',
        description:
            'Классический диван с глубокой стёжкой капитоне и обивкой из мягкого велюра. Три просторных сиденья и высокие подлокотники.',
    },
    {
        id: 2,
        name: 'Кресло «Берген»',
        label: 'Кресла',
        badge: 'Новинка',
        categories: ['popular', 'new'],
        price: 24900,
        image: armchair,
        alt: 'Кресло «Берген» с высокой спинкой в бежевой льняной обивке',
        description:
            'Кресло с высокой спинкой, вертикальной стёжкой и льняной обивкой. Декоративные гвозди по контуру и тёмные устойчивые ножки.',
    },
    {
        id: 3,
        name: 'Обеденный стол «Фьорд»',
        label: 'Столы',
        badge: 'Новинка',
        categories: ['new'],
        price: 38500,
        image: table,
        alt: 'Овальный обеденный стол «Фьорд» из массива дерева',
        description:
            'Овальный обеденный стол из массива дерева с тёплым янтарным лаком. Просторная столешница и прочные ножки.',
    },
    {
        id: 4,
        name: 'Кровать «Сканди»',
        label: 'Кровати',
        badge: 'Хит продаж',
        categories: ['popular'],
        price: 52000,
        image: bed,
        alt: 'Двуспальная кровать «Сканди» с мягким изголовьем в бежевой обивке',
        description:
            'Двуспальная кровать с мягким изголовьем и вертикальными вставками. Бежевая велюровая обивка и ортопедическое основание.',
    },
    {
        id: 5,
        name: 'Комод «Эльба»',
        label: 'Комоды',
        badge: 'Новинка',
        categories: ['new'],
        price: 29900,
        image: dresser,
        alt: 'Белый комод «Эльба» с четырьмя ящиками',
        description:
            'Вместительный комод с четырьмя ящиками, белыми глянцевыми фасадами и хромированными ручками.',
    },
    {
        id: 6,
        name: 'Стеллаж «Вега»',
        label: 'Стеллажи',
        badge: 'Хит продаж',
        categories: ['popular', 'new'],
        price: 21900,
        image: shelf,
        alt: 'Высокий открытый стеллаж «Вега» из светлого дерева',
        description:
            'Высокий открытый стеллаж из светлого массива дерева на пять ярусов. Подходит для книг, растений и декора.',
    },
];
