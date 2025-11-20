
function checkTemp() {
  let waterTempF = prompt("What is the water temperature (°F)?");
  waterTempF = Number(waterTempF);

 if (!isValidTemp(waterTempF)) {
  showOutput("⚠️ Please enter a real number for °F.");
  return;
}

function isValidTemp(temp) {
  return !isNaN(temp) && temp > 0;
}


  if (isCold(waterTempF)) {
    showOutput("🥶 Brrr! The reef feels awfully cold today. Perry's hiding in the kelp.");
  } else if (isComfortable(waterTempF)) {
    showOutput("🏖️ Perfect diving weather! Perry's swimming well-tempered and happily.");
  } else {
    showOutput("🔥 HOT, HOT, HOT. Whoa! The reef feels tropical today!");
  }
}

function showOutput(message) {
  $("#output").html(message);
}

function isCold(temp) {
  return temp < 60;
}

function isComfortable(temp) {
  return temp >= 60 && temp <= 75;
}



$("#temp-button").click(function () {
  checkTemp();
});


$(".temp-card").hover(
  function () {
    $(this).addClass("glow").animate({ height: "+=6px" }, 120);
  },
  function () {
    $(this).removeClass("glow").animate({ height: "-=6px" }, 120);
  }
);

$(".temp-card").on("click", function () {
  showFishPreferenceFromCard(this);
});

function showFishPreferenceFromCard(cardElement) {
  const msg = $(cardElement).data("msg");
  $("#fish-output").html(msg);
}


function highlightFish(fishId, message) {
  // reset both borders to the default dark blue first
  $("#perry").css("border-color", "#001f3f");
  $("#spike").css("border-color", "#001f3f");

  // update the message
  $("#fish-output").html(message);

  // give the selected fish the hot pink border
  $("#" + fishId).css("border-color", "#ff33cc");
}

$("#perry").dblclick(function () {
  highlightFish(
    "perry",
    "Perry (blue & yellow reef fish) is loving the cooler deep water today ❄️"
  );
});

$("#spike").dblclick(function () {
  highlightFish(
    "spike",
    "Spike the purple tang is happiest in warmer reef-cave water 🌞"
  );
});
