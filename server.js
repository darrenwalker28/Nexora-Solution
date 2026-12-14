import express from "express";

const app = express();
app.set("view engine", "ejs");
const PORT = process.env.PORT || 3000;

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  console.log(`[NEXORA DIGITAL INTELLIGENCE] ${req.method} ${req.path}`);
  next();
});

app.use(express.static("public"));

function requestLogger(req, res, next) {
  const time = new Date().toLocaleTimeString();

  console.log(
    `[Nexora] ${time} | ${req.method} ${req.path}`
  );

  next();
}

app.use(requestLogger);

function managementAnnouncement(req, res, next) {
  res.locals.announcement =
    "Through strategically optimized digital accessibility, Nexora has successfully reduced the physical proximity requirements of global innovation.";

  next();
}

app.use(managementAnnouncement);

function teamPageTracker(req, res, next) {
  console.log(
    "[Brent] Leadership directory engagement detected."
  );

  next();
}

const employees = [
  {
    id: 1,
    name: "Blaine Sterling",
    title: "Chief Executive Officer",
    description:
      "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
    image: "/images/blaine.jpg",
    department: "Executive",
    status: "Active"
  },
  {
    id: 2,
    name: "Eli Mercer",
    title: "Senior Full-Stack Solutions Architect",
    description:
      "Builds the things management has already announced.",
    image: "/images/eli.jpg",
    department: "Development",
    status: "Active"
  },
  {
    id: 3,
    name: "Madison Vale",
    title: "Vice President of People, Culture & Human Optimization",
    description:
      "Helping employees reach their full algorithmically determined potential.",
    image: "/images/madison.jpg",
    department: "Human Optimization",
    status: "Active"
  },
  {
    id: 4,
    name: "Brent Chadwick",
    title: "Director of Strategic Alignment & Synergy",
    description:
      "Aligning strategic outcomes with other strategically aligned outcomes.",
    image: "/images/brent.jpg",
    department: "Strategy",
    status: "Active"
  },
  {
    name: "Dexter Grif",
    title: "Assistant to the Regional Manager",
    description:
      "Provides support and assistance to the Regional Manager, not to be confused with the Assistant Regional Manager.",
    image: "/images/eli.jpg"
  }
];

app.get("/api/team", (req, res) => {
  res.json(employees);
});

const services = [
  {
    id: 1,
    name: "AI Strategy",
    category: "Consulting"
  },
  {
    id: 2,
    name: "Digital Transformation",
    category: "Technology"
  },
  {
    id: 3,
    name: "Strategic Alignment",
    category: "Apparently a Service"
  },
  {
    id: 4,
    name: "Synergy Optimization",
    category: "Synergy"
  }
];

app.get("/api/services", (req, res) => {
  res.json(services);
});

// Casey finished the home route before the staffing "realignment."
app.get("/", (req, res) => {
  res.send(`

    <link rel="stylesheet" href="/css/styles.css">

    <h1>Welcome to Nexora Solutions</h1>

    <h2>Innovating Tomorrow. Today.</h2>
    
    <p>
      Nexora Solutions delivers forward-thinking technology
      solutions for organizations preparing for whatever
      management has decided the future looks like this week.
    </p>

    <h2>What We Do</h2>

    <ul>
      <li>Digital transformation </li>
      <li>AI-powered innovation</li>
      <li>Strategic optimization</li>
      <li>Cross-functional synergy</li>
    </ul>
    `);
});

app.get("/about", (req, res) => {
  res.render("about", {
    pageTitle: "About Nexora",
    companyMessage:
      "Empowering innovation through strategic synergy.",
    activePage: "about"
  });
});

app.get("/services", (req, res) => {
  res.send("We deliver scalable, AI-powered solutions that transform tomorrow's challenges into today's strategic opportunities.");
});

app.get("/synergy", (req, res) => {
  res.send("Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic outcomes.");
});

app.get("/innovation", (req, res) => {
  res.send("Nexora transforms emerging possibilities into scalable innovation ecosystems designed for tomorrow's opportunities.");
});

app.get("/careers", (req, res) => {
  res.send("Join Nexora and become part of a future-focused culture where human potential and intelligent systems grow together.");
});

app.get("/leadership", (req, res) => {
  res.send("Meet the leadership team at Nexora Solutions.");
});

app.get("/buzzword-generator", (req, res) => {
  res.send(`
    <h1>Generate your own buzzwords</h1>

    <p>
      Leverage our buzzword generator to acquire lingo that you 
      can integrate into your next executive presentation.
      Impress stakeholders with your innovative ideas.
    </p>

    <h2>Buzzwords to start using right now</h2>
    
    <ul>
      <li>synergy</li>
      <li>stakeholder</li>
      <li>leverage</li>
      <li>integration</li>
    </ul>
    `);
});

app.get("/team", teamPageTracker, (req, res) => {
  res.render("team", {
    pageTitle: "Meet the Nexora Leadership Team",
    departmentMessage:
      "Innovation is our strategy. Alignment is our passion.",
    managementName: "Blaine Sterling",
    managementMessage:
      "We are committed to delivering forward-thinking technology solutions that empower organizations to thrive in an ever-evolving digital landscape.",
    employees: employees,
    activePage: "team"
    });
});

app.get("/request", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
      <title>Contact Nexora</title>
      <link rel="stylesheet" href="/css/styles.css">
      </head>
      <body>
        <main>
          <section>
            <h1>Strategic Service Experience Optimization Request</h1>
            
            <p>
              Tell Nexora how we can help you achieve your strategic objectives.
            </p>
            
            <form action="/request" method="POST">
              <p>
                <label for="name">Your Name</label><br>
                <input type="text"
                  id="name"
                  name="name"
                  required>
              </p>
              
              <p>
                <label for="category">
                  Request Category
                </label><br>
                
                <select id="category"
                  name="category"
                  required>
                  <option value="">
                    Select a category
                  </option>
                  <option value="General Question">
                    General Question
                  </option>
                  <option value="Service Request">
                    Service Request
                  </option>
                  <option value="Strategic Alignment">
                    Strategic Alignment
                  </option>
                  <option value="Synergy Assessment">
                    Synergy Assessment
                  </option>
                </select>
              </p>
              
              <p>
                <label for="message">
                  Your Message
                </label><br>
                
                <textarea id="message"
                  name="message"
                  rows="5"
                  required></textarea>
              </p>
              
              <button type="submit">
                Submit Request
              </button>
            </form>
          </section>
        </main>
      </body>
      </html>
    `);
});

app.post("/request", (req, res) => {
  const name = req.body.name;
  const category = req.body.category;
  const message = req.body.message;

  if (
    typeof name !== "string" ||
    typeof category !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !category.trim() ||
    !message.trim()
  ) {
    return res.status(400).send(
      "Please complete all required fields."
    );
  }

  console.log("New Nexora request received.");
  console.log("Category:", category);

  res.send(`
    <h1>Request Received</h1>
    
    <p>Thank you, ${escapeHTML(name)}!</p>
    
    <p>
      Your ${escapeHTML(category)} request has been received.
    </p>
    
    <p>
      A member of our strategic engagement team will review you request.
    </p>
    
    <a href="/request">Submit another request</a>
  `);
});

app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "Page Not Found"
  });
});

app.use((err, req, res, next) => {
  console.error("[Nexora Error]", err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).render("500", {
    pageTitle: "Something Went Wrong"
  });
});

// TODO: Complete the missing value so the server knows which port to listen on.
app.listen(PORT, () => {
  console.log(`Nexora server running at http://localhost:${PORT}`);
});
