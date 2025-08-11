const text = document.getElementById("quote");
const author = document.getElementById("author");
const tweetButton = document.getElementById("tweet");

async function getNewQuote() {
    try {
        const url = "https://type.fit/api/quotes";
        const response = await fetch(url);
        const allQuotes = await response.json();

        const indx = Math.floor(Math.random() * allQuotes.length);
        const quote = allQuotes[indx].text;
        let auth = allQuotes[indx].author;

        if (!auth) {
            auth = "Anonymous";
        }

        text.textContent = quote;
        author.textContent = "~ " + auth;
        tweetButton.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quote + " ~ " + auth)}`;
    } catch (error) {
        console.error("Error fetching quote:", error);
        text.textContent = "Keep going, you’re doing great!";
        author.textContent = "~ Motivator Bot";
    }
}

// Load a quote on page start
getNewQuote();
