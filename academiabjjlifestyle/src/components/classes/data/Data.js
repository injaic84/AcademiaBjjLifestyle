import anthony from '../../../assets/Images/Kids/AntSparring.jpg'
import aleandro from '../../../assets/Images/manchester/Aleandro.jpg'
import manosv from '../../../assets/Images/manchester/ManOsv.jpg'

export const CLASS_HERO = {
    Kids: {
        src: anthony
    },
    Beginners: {
        src: aleandro
    },
    Ladies: {
        src:manosv
    }
}


export const CLASS_INFO = {
    Beginners: {
        name: 'Beginners',
        description: 'This class is designed for those new to Brazilian Jiu-Jitsu. It focuses on fundamental techniques, basic positions, and essential submissions. The curriculum is structured to build a strong foundation in BJJ, ensuring that students develop proper form and understanding of the art.',
        instructor: ['Professor Lucio Sergio',
             ' & Coach Paulo Diogo'
            ],
    },
    Advanced: {
        name: 'Advanced',
        description: 'This class is for students who have a solid understanding of BJJ fundamentals and are ready to advance their skills. It covers more complex techniques, sparring scenarios, and competitive strategies.',
        instructor: 'Professor Lucio Sergio',
    },
    Kids: {
        name: 'Kids',
        description: 'This class is tailored for young practitioners, focusing on fun, safe, and engaging activities that promote physical development and a love for the sport.',
        instructor: ['Professor Lucio Sergio',
             ' & Coach Paulo Diogo'
            ],
    },
    Ladies: {
        name: 'Ladies',
        description: 'This class is designed specifically for women, providing a supportive and empowering environment to learn BJJ. It focuses on techniques and strategies that cater to the unique needs of female practitioners.',
        instructor: [
            'Professor Lucio Sergio',
            ' & Coach Paulo Diogo'
        ],
    },
    Sparring: {
        name: 'Sparring',
        description: 'This class is focused on live sparring sessions, allowing students to apply techniques in a controlled environment. It emphasizes practical application, timing, and strategy.',
        instructor: 'Professor Lucio Sergio',
    }
}
