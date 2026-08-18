<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class PageSeeder extends Seeder
{
    private array $defaultPages = [
        'hero' => [
            'bgText' => 'BAJUUN',
            'titleLine1' => 'TURNING COMPLEX',
            'titleLine2' => 'INTO CLEAN',
            'titleLine3' => 'CODE',
            'description' => 'I design and build high-performance websites and applications that help businesses grow.',
            'button' => 'SEE PROJECTS',
            'image' => '',
        ],
        'resume' => [
            'bgText' => 'BAJUUN',
            'label' => 'My Resume',
            'image' => '',
            'titleHighlight' => 'Problem Solutions',
            'titlePrefix' => 'Real',
            'titleSuffix' => 'Experience',
            'experiences' => [
                ['icon' => '↗', 'date' => '2021 - Present', 'title' => 'Lead Product Designer', 'company' => 'Google'],
                ['icon' => '↗', 'date' => '2018 - 2021', 'title' => 'Senior Product Designer', 'company' => 'Webflow'],
                ['icon' => '↗', 'date' => '2016 - 2018', 'title' => 'Junior UX/UI Designer', 'company' => 'LinkedIn'],
                ['icon' => '↗', 'date' => '2014 - 2016', 'title' => 'Graphics Designer', 'company' => 'Apple'],
            ],
        ],
        'services' => [
            'label' => 'Popular Services',
            'titleHighlight' => 'Special Service',
            'titlePrefix' => 'My',
            'titleSuffix' => 'For your Business Development',
            'services' => [
                ['number' => '01.', 'title' => 'Website Development', 'description' => 'Modern, responsive and high-performance websites.'],
                ['number' => '02.', 'title' => 'Web Application Development', 'description' => 'Scalable web applications built with modern technologies.'],
                ['number' => '03.', 'title' => 'Mobile Application Development', 'description' => 'Beautiful and functional mobile applications.'],
                ['number' => '04.', 'title' => 'UI/UX Design', 'description' => 'Clean and user-friendly digital experiences.'],
                ['number' => '05.', 'title' => 'System Development', 'description' => 'Custom business systems designed for your workflow.'],
                ['number' => '06.', 'title' => 'API & Database Development', 'description' => 'Secure APIs and reliable database solutions.'],
            ],
        ],
        'skills' => [
            'bgText' => 'BAJUUN',
            'label' => 'My Skills',
            'titleHighlight' => 'Skills & Experience',
            'titlePrefix' => "Let's Explore Popular",
            'description' => 'I build modern, responsive and scalable digital solutions using modern technologies and clean development practices.',
            'button' => 'Learn More',
            'skills' => [
                ['name' => 'React', 'level' => '95%', 'icon' => '⚛'],
                ['name' => 'JavaScript', 'level' => '90%', 'icon' => 'JS'],
                ['name' => 'Laravel', 'level' => '93%', 'icon' => 'L'],
                ['name' => 'PHP', 'level' => '90%', 'icon' => 'PHP'],
                ['name' => 'MySQL', 'level' => '86%', 'icon' => '◆'],
                ['name' => 'Flutter', 'level' => '82%', 'icon' => 'F'],
                ['name' => 'Python', 'level' => '80%', 'icon' => '🐍'],
                ['name' => 'Git', 'level' => '94%', 'icon' => '◆'],
            ],
        ],
        'company' => [
            'clients' => [
                ['name' => 'BWMHS', 'fullName' => 'Benjamin William Mkapa High School'],
                ['name' => 'MBUNIETECH', 'fullName' => 'MBUNIETECH'],
            ],
        ],
        'service' => [
            'heroTitle' => 'Popular Service',
            'label' => 'What I Do',
            'titleHighlight' => 'Problem Solutions',
            'titlePrefix' => 'Real',
            'titleSuffix' => 'Experience',
            'description' => 'I build modern, responsive and scalable digital solutions that solve real business problems and deliver meaningful experiences for users.',
            'imageMain' => '',
            'imageSmall' => '',
            'features' => [
                '5+ Years Of Experience',
                'Professional Web Developer',
                'Mobile Apps Development',
                'UI/UX Design & Development',
            ],
            'button' => 'Learn More',
            'services' => [
                ['number' => '01.', 'title' => 'Web Development', 'description' => 'Modern and responsive websites built for performance, security and scalability.'],
                ['number' => '02.', 'title' => 'Mobile Application', 'description' => 'User-friendly mobile applications designed for Android and modern platforms.'],
                ['number' => '03.', 'title' => 'UI/UX Design', 'description' => 'Clean and intuitive interfaces focused on usability and user experience.'],
                ['number' => '04.', 'title' => 'System Development', 'description' => 'Custom business systems and management platforms built around your requirements.'],
            ],
        ],
        'projects' => [
            'pageTitle' => 'Project Grid View',
            'projects' => [
                ['id' => 1, 'category' => 'Mobile Apps', 'title' => 'MuJuice Mobile Application', 'image' => ''],
                ['id' => 2, 'category' => 'Development', 'title' => 'MBUNIETECH Business Platform', 'image' => ''],
                ['id' => 3, 'category' => 'Design', 'title' => 'Modern Portfolio Website', 'image' => ''],
                ['id' => 4, 'category' => 'Development', 'title' => 'School Management System', 'image' => ''],
                ['id' => 5, 'category' => 'Design', 'title' => 'Creative Graphics Design', 'image' => ''],
                ['id' => 6, 'category' => 'Branding', 'title' => 'Digital Brand Identity', 'image' => ''],
            ],
        ],
        'about' => [
            'headingTop' => 'About Me',
            'headingTitle' => 'About',
            'headingStrong' => 'Me',
            'label' => 'About Me',
            'titleHighlight' => 'Problem',
            'titleHighlight2' => 'Solutions',
            'titlePrefix' => 'Professional',
            'titleSuffix' => 'For Digital Products',
            'description1' => 'I am a Full Stack Developer focused on building modern, responsive and scalable digital solutions. I combine clean code, creative thinking and user-centered design to create products that solve real-world problems.',
            'description2' => 'I work across frontend and backend technologies to transform ideas into reliable and user-friendly digital experiences.',
            'skillsLeft' => ['Branding & Design', 'Web Development'],
            'skillsRight' => ['Digital Marketing', 'Product Design'],
            'button' => 'Learn More',
            'role1' => 'Full Stack Developer',
            'role2' => 'UI/UX Designer',
            'role3' => 'Software Developer',
            'badgeYears' => '3+',
            'badgeText' => ['Years Of', 'Experience'],
            'image' => '',
        ],
        'contact' => [
            'pageTitle' => 'Contact Us',
            'smallTitle' => 'Get In Touch',
            'titleHighlight' => 'Next Projects',
            'titlePrefix' => "Let's Talk For your",
            'description' => "Let's work together to build modern, scalable and user-friendly digital solutions.",
            'officeHeading' => 'Main Office',
            'address' => ['Dar es Salaam,', 'Tanzania'],
            'email' => 'amiri@example.com',
            'phone' => '+255 700 000 000',
            'followHeading' => 'Follow Me',
            'formHeading' => 'Send Us Message',
            'namePlaceholder' => 'Your Full Name',
            'emailPlaceholder' => 'your@email.com',
            'phonePlaceholder' => '+255 700 000 000',
            'subjectPlaceholder' => 'Project Subject',
            'messagePlaceholder' => 'Write your message...',
        ],
        'clients' => [
            ['name' => 'Amiri Bajuun', 'email' => 'amiri@example.com', 'phone' => '+255 700 000 000', 'project' => 'Portfolio Website'],
        ],
        'settings' => [
            'siteName' => 'Amiri Bajuun',
            'siteTitle' => 'bajuun',
            'contactEmail' => 'amiri@example.com',
            'contactPhone' => '+255 700 000 000',
            'address' => 'Dar es Salaam, Tanzania',
            'socials' => ['facebook' => '#', 'twitter' => '#', 'linkedin' => '#', 'instagram' => '#'],
        ],
        'colors' => [
            'accent' => '#00e676',
            'accentHover' => '#00c964',
            'navAccent' => '#2563eb',
            'sidebarBg' => '#21312c',
            'danger' => '#ff6b6b',
        ],
    ];

    public function run(): void
    {
        foreach ($this->defaultPages as $slug => $data) {
            Page::updateOrCreate(
                ['slug' => $slug],
                ['data' => $data]
            );
        }
    }
}