function showChat() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("chat").style.display = "flex";
}

function addMessage(text, sender="bot") {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  if(sender === "bot"){
    msg.innerHTML = `<img src="avatar.png" class="avatar-small"> ${text}`;
  } else {
    msg.innerHTML = text;
  }

  document.getElementById("messages").appendChild(msg);
  document.getElementById("messages").scrollTop = document.getElementById("messages").scrollHeight;
}

function getRecipe() {
  const ing = document.getElementById("ingredients").value.trim();
  if(!ing) return;

  addMessage("🧑‍🍳 Ingredients: " + ing, "user");
  document.getElementById("ingredients").value = "";

  // Fake recipes for demo (no backend)
  const recipes = {
    rice: {
      title: "Fried Rice",
      ingredients: ["Rice", "Vegetables", "Soy Sauce"],
      steps: [
        "Heat oil in a pan.",
        "Add chopped vegetables and stir fry.",
        "Add cooked rice and soy sauce.",
        "Mix well and serve hot."
      ]
    },
    roti: {
      title: "Roti Upma",
      ingredients: ["Roti", "Onion", "Tomato"],
      steps: [
        "Tear rotis into small pieces.",
        "Sauté onion and tomato in oil.",
        "Add roti pieces and mix well.",
        "Cook for 3 minutes and serve."
      ]
    },
    tomato: {
      title: "Tomato Curry",
      ingredients: ["Tomato", "Onion", "Spices"],
      steps: [
        "Chop tomato and onion.",
        "Cook onion until golden.",
        "Add tomato and spices.",
        "Simmer until thick and serve."
      ]
    }
  };

  const typing = document.createElement("div");
  typing.classList.add("message", "bot", "typing");
  typing.innerHTML = "Panchamrit AI is cooking up ideas...";
  document.getElementById("messages").appendChild(typing);

  setTimeout(() => {
    typing.remove();

    let recipe = null;
    for (let key in recipes) {
      if (ing.toLowerCase().includes(key)) {
        recipe = recipes[key];
        break;
      }
    }

    if(recipe){
      let stepsHtml = recipe.steps.map(s => `<li>🍴 ${s}</li>`).join("");
      let ingredientsHtml = recipe.ingredients.map(i => `<li>🥕 ${i}</li>`).join("");

      addMessage(
        `<b>${recipe.title}</b><br>
         <b>Ingredients:</b><ul>${ingredientsHtml}</ul>
         <b>Steps:</b><ol>${stepsHtml}</ol>`,
        "bot"
      );
    } else {
      addMessage("😔 No recipes found. Try rice, roti, or tomato!", "bot");
    }
  }, 1000); // fake delay for realism
}
