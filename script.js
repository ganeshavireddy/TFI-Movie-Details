const movies = [
  {
    title: "RRR",
    year: "2022",
    image: "https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg",
    description: "A tale of two legendary revolutionaries.",
    wiki: "https://en.wikipedia.org/wiki/RRR_(2022_film)"
  },
  {
    title: "Baahubali",
    year: "2015",
    image: "https://upload.wikimedia.org/wikipedia/en/5/5f/Baahubali_The_Beginning_poster.jpg",
    description: "The beginning of the epic saga.",
    wiki: "https://en.wikipedia.org/wiki/Baahubali:_The_Beginning"
  },
  {
    title: "Pushpa",
    year: "2021",
    image: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_-_The_Rise_%282021_film%29.jpg",
    description: "A red sand smuggler rises in power.",
    wiki: "https://en.wikipedia.org/wiki/Pushpa:_The_Rise"
  },
  {
    title: "Gabbar Singh",
    year: "2012",
    image: "https://upload.wikimedia.org/wikipedia/en/9/90/Gabbar_singh_poster.jpg",
    description: "A daring cop fights crime his own way.",
    wiki: "https://en.wikipedia.org/wiki/Gabbar_Singh_(film)"
  },
  {
    title: "Attarintiki Daredi",
    year: "2013",
    image: "https://upload.wikimedia.org/wikipedia/en/f/fd/Attarintiki_Daredi.jpg",
    description: "A man tries to reunite his family with humor and love.",
    wiki: "https://en.wikipedia.org/wiki/Attarintiki_Daredi"
  },
  {
    title: "Bheemla Nayak",
    year: "2022",
    image: "https://upload.wikimedia.org/wikipedia/en/b/bb/Bheemla_Nayak.jpg",
    description: "A battle between ego and duty.",
    wiki: "https://en.wikipedia.org/wiki/Bheemla_Nayak"

  }
  ,
  {
    title: "Ala Vaikunthapurramuloo",
    year: "2020",
    image: "https://upload.wikimedia.org/wikipedia/en/2/28/Ala_Vaikunthapurramuloo.jpeg",
    description: "A stylish family entertainer about identity and values.",
    wiki: "https://en.wikipedia.org/wiki/Ala_Vaikunthapurramuloo"
  },
  {
    title: "Arjun Reddy",
    year: "2017",
    image: "https://upload.wikimedia.org/wikipedia/en/4/46/Arjun_Reddy.jpg",
    description: "A raw and intense story of a surgeon dealing with heartbreak.",
    wiki: "https://en.wikipedia.org/wiki/Arjun_Reddy"
  },
  {
    title: "Fidaa",
    year: "2017",
    image: "https://upload.wikimedia.org/wikipedia/en/8/8c/Fidaa_poster.jpg",
    description: "A romantic story of a young man and woman from different cultures.",
    wiki: "https://en.wikipedia.org/wiki/Fidaa"
  },
  {
    title: "Khaidi No. 150",
    year: "2017",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0e/Chiranjeevi%27s_Khaidi_No.150_poster.jpg",
    description: "Chiranjeevi’s comeback film, an action drama.",
    wiki: "https://en.wikipedia.org/wiki/Khaidi_No._150"
  },
  {
    title: "Manam",
    year: "2014",
    image: "https://upload.wikimedia.org/wikipedia/en/0/0c/Manam_poster.jpg",
    description: "A family drama spanning three generations with reincarnation.",
    wiki: "https://en.wikipedia.org/wiki/Manam_(film)"
  },
  {
    title: "Srimanthudu",
    year: "2015",
    image: "https://upload.wikimedia.org/wikipedia/en/8/87/Srimanthudu_poster.jpg",
    description: "A rich man adopts a village to bring change.",
    wiki: "https://en.wikipedia.org/wiki/Srimanthudu"
  },
  {
    title: "Race Gurram",
    year: "2014",
    image: "https://upload.wikimedia.org/wikipedia/en/6/64/Race_Gurram_%28film%29_poster.jpg",
    description: "An action comedy about two brothers on opposite sides.",
    wiki: "https://en.wikipedia.org/wiki/Race_Gurram"
  },
  {
    title: "Geetha Govindam",
    year: "2018",
    image: "https://upload.wikimedia.org/wikipedia/en/4/46/Geetha_Govindam.jpg",
    description: "A charming romantic comedy about misunderstandings and love.",
    wiki: "https://en.wikipedia.org/wiki/Geetha_Govindam"
  },
  {
    title: "Maharshi",
    year: "2019",
    image: "https://upload.wikimedia.org/wikipedia/en/3/37/Maharshi_poster.jpg",
    description: "A story about reconnecting with one’s roots and farming.",
    wiki: "https://en.wikipedia.org/wiki/Maharshi_(2019_film)"
  },
  {
    title: "DJ: Duvvada Jagannadham",
    year: "2017",
    image: "https://upload.wikimedia.org/wikipedia/en/7/72/DJ_film_poster.jpg",
    description: "A vigilante action comedy starring Allu Arjun.",
    wiki: "https://en.wikipedia.org/wiki/Duvvada_Jagannadham"
  },
  {
    title: "Kushi",
    year: "2001",
    image: "https://tse3.mm.bing.net/th/id/OIP.DwrusVgsrkFus1myDcpohwAAAA?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "A romantic comedy with unforgettable chemistry.",
    wiki: "https://en.wikipedia.org/wiki/Kushi_(2001_film)"
  },
  {
    title: "Khaleja",
    year: "2010",
    image: "https://upload.wikimedia.org/wikipedia/en/d/dc/Mahesh_khaleja_poster.jpg",
    description: "A man fights to save a village from a deadly disease.",
    wiki: "https://en.wikipedia.org/wiki/Khaleja"
  },
  {
    title: "Thamudu",
    year: "1999",
    image: "https://upload.wikimedia.org/wikipedia/en/b/b8/Thammudu.jpg",
    description: "A sports drama about a troubled youth who finds redemption.",
    wiki: "https://en.wikipedia.org/wiki/Thammudu"
  },
  {
    title: "Athadu",
    year: "2005",
    image: "https://upload.wikimedia.org/wikipedia/en/e/ee/Athadu_Poster.jpg",
    description: "An action thriller about an assassin's quest for redemption.",
    wiki: "https://en.wikipedia.org/wiki/Athadu"
  },
  {
    title: "Pokiri",
    year: "2006",
    image: "https://upload.wikimedia.org/wikipedia/en/b/b2/Pokiri_movie_poster.jpg",
    description: "A ruthless undercover cop fights crime in the city.",
    wiki: "https://en.wikipedia.org/wiki/Pokiri"
  }
];

const container = document.getElementById('movieContainer');
const searchInput = document.getElementById('searchInput');

function displayMovies(movieList) {
  container.innerHTML = '';
  if (movieList.length === 0) {
    container.innerHTML = `<p style="color:gray; font-size:18px;">No movies found.</p>`;
    return;
  }

  movieList.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title}">
      <div class="info">
        <h3>${movie.title} (${movie.year})</h3>
        <p>${movie.description}</p>
      </div>
    `;
    
    // Add click event to navigate to wiki page
    card.style.cursor = "pointer";
    card.addEventListener('click', () => {
      window.open(movie.wiki, '_blank');
    });

    container.appendChild(card);
  });
}

// Sort movies alphabetically by title (case insensitive)
function sortMoviesAlphabetically(moviesArr) {
  return moviesArr.slice().sort((a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(query) ||
    movie.description.toLowerCase().includes(query) ||
    movie.year.includes(query)
  );
  
  const sortedFiltered = sortMoviesAlphabetically(filtered);
  displayMovies(sortedFiltered);
});

// Initial load
const sortedMovies = sortMoviesAlphabetically(movies);
displayMovies(sortedMovies);
