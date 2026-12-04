import type { Ad } from '../types/Ad';

export const sampleAds: Ad[] = [
    {
        id: '1',
        title: 'Medžio atspalvio valgomojo stalas',
        description: 'Natūralaus medžio atspalvio valgomojo stalas su apvalintu stalviršiu ir keturiomis siaurėjančiomis kojomis. Nuotraukose matomi apvalus ir pailgintas variantai.',
        price: 120,
        category: 'tables',
        images: [
            require('../../assets/oak-dining-table-1.png'),
            require('../../assets/oak-dining-table-2.png'),
            require('../../assets/oak-dining-table-3.png'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '2',
        title: 'Baltas rašomasis stalas',
        description: 'Baltas rašomasis stalas su dviem plačiais stalčiais ir sidabro spalvos rankenėlėmis. Šonuose vientisos plokštės, po stalviršiu palikta vietos kojoms.',
        price: 55,
        category: 'tables',
        images: [
            require('../../assets/darbo-stalas-1.jpg'),
            require('../../assets/darbo-stalas-2.jpg'),
            require('../../assets/darbo-stalas-3.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '3',
        title: 'Apvalus kavos staliukas',
        description: 'Apvalus kavos staliukas su medžio rašto stalviršiu, apatine lentyna ir juodomis kojelėmis. Šonus puošia juodos vertikalios juostelės, lentyna pasiekiama per atviras šonų dalis.',
        price: 40,
        category: 'tables',
        images: [
            require('../../assets/kavos-staliukas-1.jpg'),
            require('../../assets/kavos-staliukas-2.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '4',
        title: 'Pilka biuro kėdė su galvos atrama',
        description: 'Pilka biuro kėdė su tinkliniu atlošu, minkšta sėdyne, galvos atrama ir porankiais. Šviesus rėmas, penkių atramų pagrindas su ratukais ir reguliavimo svirtys po sėdyne.',
        price: 65,
        category: 'chairs',
        images: [
            require('../../assets/biuro-kede-1.jpg'),
            require('../../assets/biuro-kede-2.jpg'),
            require('../../assets/biuro-kede-3.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '5',
        title: 'Trys valgomojo kėdės',
        description: 'Trijų pilkų minkštų valgomojo kėdžių komplektas. Aukšti atlošai dekoruoti sagutėmis, kraštai – metalinėmis kniedėmis. Tamsios kojelės, atlošo nugaroje dekoratyvinis žiedas. Kaina už visas tris kėdes; stalas neįskaičiuotas.',
        price: 100,
        category: 'chairs',
        images: [
            require('../../assets/valgomojo-kedes-1.jpg'),
            require('../../assets/valgomojo-kedes-2.jpg'),
            require('../../assets/valgomojo-kedes-3.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '6',
        title: 'Bambukinė supamoji kėdė',
        description: 'Natūralaus atspalvio bambukinė supamoji kėdė su porankiais ir aukštu atlošu. Sėdynė bei atlošas iš siaurų juostelių, apačioje lenktos supimosi pavažos. Be pagalvėlės.',
        price: 75,
        category: 'chairs',
        images: [
            require('../../assets/supamoji-kede-1.jpg'),
            require('../../assets/supamoji-kede-2.jpg'),
            require('../../assets/supamoji-kede-3.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '7',
        title: 'Dviejų durų drabužių spinta',
        description: 'Šviesiai pilkšva dviejų durų drabužių spinta su ilgomis aukso spalvos rankenėlėmis. Viduje – kabinimo skersinis ir atskiros lentynos drabužiams bei daiktams.',
        price: 130,
        category: 'cabinets',
        images: [
            require('../../assets/drabuziu-spinta-1.jpg'),
            require('../../assets/drabuziu-spinta-2.jpg'),
            require('../../assets/drabuziu-spinta-3.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '8',
        title: 'Balta komoda su keturiais stalčiais',
        description: 'Balta komoda su keturiais plačiais stalčiais ir lygiais fasadais be išsikišančių rankenėlių. Apačioje įtrauktas cokolis. Parduodama keturių stalčių komoda, be nuotraukose esančių dekoracijų ir kitų baldų.',
        price: 60,
        category: 'cabinets',
        images: [
            require('../../assets/komoda-1.jpg'),
            require('../../assets/komoda-2.jpg'),
            require('../../assets/komoda-3.jpg'),
            require('../../assets/komoda-4.jpg'),
        ],
        authorId: 'demo-user',
    },
    {
        id: '9',
        title: 'Knygų lentyna su trimis stalčiais',
        description: 'Siaura, aukšta tamsaus medžio rašto knygų lentyna. Viršuje keturi atviri skyriai knygoms ar dekoracijoms, apačioje trys stalčiai. Dekoracijos į kainą neįskaičiuotos.',
        price: 45,
        category: 'cabinets',
        images: [
            require('../../assets/knygu-lentyna-1.jpg'),
            require('../../assets/knygu-lentyna-2.jpg'),
            require('../../assets/knygu-lentyna-3.jpg'),
        ],
        authorId: 'demo-user',
    },
];



