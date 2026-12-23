// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "*Co-first authors. †Co-corresponding authors.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "A current version of my CV is available below.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "dropdown-bookshelf",
              title: "Bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "books-a-mathematician-39-s-apology",
          title: 'A Mathematician&amp;#39;s Apology',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a_mathematicians_apology/";
            },},{id: "books-issue-01-origins",
          title: 'Issue 01: Origins',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/asimov_press_issue_01/";
            },},{id: "books-issue-02-technology",
          title: 'Issue 02: Technology',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/asimov_press_issue_02/";
            },},{id: "books-four-reincarnations-poems",
          title: 'Four Reincarnations: Poems',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/four_reincarnations/";
            },},{id: "books-genentech-the-beginnings-of-biotech",
          title: 'Genentech: The Beginnings of Biotech',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/genentech/";
            },},{id: "books-mathematica-a-secret-world-of-intuition-and-curiosity",
          title: 'Mathematica: A Secret World of Intuition and Curiosity',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mathematica/";
            },},{id: "books-six-math-essentials",
          title: 'Six Math Essentials',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/six_math_essentials/";
            },},{id: "books-solving-mathematical-problems-a-personal-perspective",
          title: 'Solving Mathematical Problems: A Personal Perspective',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/solving_mathematical_problems/";
            },},{id: "books-the-art-of-doing-science-and-engineering-learning-to-learn",
          title: 'The Art of Doing Science and Engineering: Learning to Learn',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_art_of_doing_science_and_engineering/";
            },},{id: "books-the-drunkard-39-s-walk-how-randomness-rules-our-lives",
          title: 'The Drunkard&amp;#39;s Walk: How Randomness Rules Our Lives',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_drunkards_walk/";
            },},{id: "books-the-man-who-knew-infinity-a-life-of-the-genius-ramanujan",
          title: 'The Man Who Knew Infinity: A Life of the Genius Ramanujan',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_man_who_knew_infinity/";
            },},{id: "books-the-man-who-loved-only-numbers",
          title: 'The Man Who Loved Only Numbers',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_man_who_loved_only_numbers/";
            },},{id: "books-the-official-stardew-valley-cookbook",
          title: 'The Official Stardew Valley Cookbook',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_official_stardew_valley_cookbook/";
            },},{id: "books-the-origins-of-efficiency",
          title: 'The Origins of Efficiency',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_origins_of_efficiency/";
            },},{id: "books-the-visual-display-of-quantitative-information",
          title: 'The Visual Display of Quantitative Information',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_visual_display_of_quantitative_information/";
            },},{id: "books-under-a-white-sky-the-nature-of-the-future",
          title: 'Under a White Sky: The Nature of the Future',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/under_a_white_sky/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%77%33%32%35%37@%63%75%6D%63.%63%6F%6C%75%6D%62%69%61.%65%64%75", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=j_oBhDAAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0000-3441-7953", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/kevinwang631", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/kevinwang631", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
