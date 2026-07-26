export const IMAGES = [
    {
        id: 1,
        src: "./src/assets/images/StaffManchester/KeshPatel.jpg",
        alt: "Kesh Patel",
        caption: "Kesh Patel",
        description: "Kesh Patel is our lead instructor based in Manchester."
    },
     {
        id: 2,
        src: "./src/assets/images/StaffManchester/PauloDiogo.jpg",
        alt: "Paulo Diogo",
        caption: "Paulo Diogo",
        description: "Paulo Diogo is our assistant instructor based in Manchester."
    },
    {
        id: 3,
        src: "./src/assets/images/StaffManchester/NoelIrwin.jpg",
        alt: "Noel Irwin",  
        caption: "Noel Irwin",
        description: "Noel Irwin is our training assistant based in Manchester."
    },    
    {
        id: 4,
        src: "./src/assets/images/StaffSouthport/RobCarr.jpg",
        alt: "Rob Car",
        caption: "Rob Carr",
        description: "Rob Carr is our lead instructor based in Southport."
    }
];


export const GYM = [
    {
        id: 1,
        src: "./src/assets/images/Logo/Southport.png",
        alt: "Academia BJJ Lifestyle Southport UK",
        link:"https://app.pilotsm.com/public/cmf2zcd35001iptj2nlps1ait/cmf2ztzur001nncj02wnk47pt/membership-groups/cmf6s7pxo000hptj2c17uj64a",
        caption: "Southport",
    },
    {
        id: 2,
        src: "./src/assets/images/Logo/Rochdale.png",
        alt: "Academia BJJ Lifestyle Rochdale UK",
        link:"http://app.pilotsm.com/public/cmowixsk8000y10tyd5imeiwf/cmp3cl7tg051wqafg1d229b9f/membership-groups/cmpgf3ndc0417intp9zk3kyg0",  
        caption: "Rochdale",
    }
];


export const CLASS_INFO = {
    Beginners: {
        name: 'Beginners',
        description: 'This class is designed for those new to Brazilian Jiu-Jitsu. It focuses on fundamental techniques, basic positions, and essential submissions. The curriculum is structured to build a strong foundation in BJJ, ensuring that students develop proper form and understanding of the art.',
        instructor: ['Professor Lucio Sergio',
             ' & Coach Paulo Diogo'
            ],
        timetable: [
            { day: 'Monday',    time: '6:00 PM - 7:30 PM' },
            { day: 'Tuesday',   time: ['Morning: 10:00 AM - 11:30 AM',' Evening:  6:00 PM - 7:30 PM'] },
            { day: 'Wednesday', time: '6:00 PM - 7:30 PM' },
            { day: 'Thursday',  time: ['10:00 AM - 11:30 AM', '6:00 PM - 7:30 PM'] },
            { day: 'Saturday',  time: '11:00 AM - 12:30 PM' },
        ],
    },
    Advanced: {
        name: 'Advanced',
        description: 'This class is for students who have a solid understanding of BJJ fundamentals and are ready to advance their skills. It covers more complex techniques, sparring scenarios, and competitive strategies.',
        instructor: 'Professor Lucio Sergio',
        timetable: [
            { day: 'Monday',    time: '6:00 PM - 7:30 PM' },
            { day: 'Tuesday',   time: ['10:00 AM - 11:30 AM',  ' / 6:00 PM - 7:30 PM'] },
            { day: 'Wednesday', time: '6:00 PM - 7:30 PM' },
            { day: 'Thursday',  time: ['10:00 AM - 11:30 AM',  ' / 6:00 PM - 7:30 PM'] },
            { day: 'Friday',    time: '' },
            { day: 'Saturday',  time: '11:00 AM - 12:30 PM' },
        ],
    },
    Kids: {
        name: 'Kids',
        description: 'This class is tailored for young practitioners, focusing on fun, safe, and engaging activities that promote physical development and a love for the sport.',
        instructor: ['Professor Lucio Sergio',
             ' & Coach Paulo Diogo'
            ],
        timetable: [
            { day: 'Monday',    time: [''] },
            { day: 'Tuesday',   time: ['5:00 PM - 6:00 PM'] },
            { day: 'Wednesday', time: [''] },
            { day: 'Thursday',  time: ['5:00 PM - 6:00 PM'] },
            { day: 'Friday',    time: [''] },
            { day: 'Saturday',  time: '10:00 AM - 11:00 PM' },
        ],
    },
    Ladies: {
        name: 'Ladies',
        description: 'This class is designed specifically for women, providing a supportive and empowering environment to learn BJJ. It focuses on techniques and strategies that cater to the unique needs of female practitioners.',
        instructor: [
            'Professor Lucio Sergio',
            ' & Coach Paulo Diogo'
        ],
        timetable: [
            { day: 'Monday',    time: [''] },
            { day: 'Tuesday',   time: [''] },
            { day: 'Wednesday', time: [''] },
            { day: 'Thursday',  time: [''] },
            { day: 'Friday',    time: ['5:00 PM - 6:00 PM'] },
            { day: 'Saturday',  time: '09:00 AM - 10:00 PM' },
        ],
    },
    Sparring: {
        name: 'Sparring',
        description: 'This class is focused on live sparring sessions, allowing students to apply techniques in a controlled environment. It emphasizes practical application, timing, and strategy.',
        instructor: 'Professor Lucio Sergio',
        timetable: [  
            { day: 'Monday',    time: [''] },
            { day: 'Tuesday',   time: ['4:00 PM - 5:00 PM'] },
            { day: 'Wednesday', time: [''] },
            { day: 'Thursday',  time: ['4:00 PM - 5:00 PM'] },
            { day: 'Friday',    time: [''] },
            { day: 'Saturday',  time: '' },
        ],
    }
}


export const NAV_ITEMS = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/classes', label: 'Classes' },
    { path: '/affiliations', label: 'Affiliations' },
    { path: 'https://app.pilotsm.com/public/cmeyhta2o0024ptj4olm9ifdd/cmeyi1kpr002aptj4vz7gdne9/membership-groups/cmfawoawq00c5ptj1rey4dxrd', label: 'Sign Up' },
    //{ path: '/blog', label: 'Blog / News' },
   // { path: '/contact', label: 'Contact' },
    
  ];

  export const loginItems = [
    { path: '/login', label: 'Login' }
  ];

  