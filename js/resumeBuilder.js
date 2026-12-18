var formattedName = HTMLheaderName.replace("%data%","Diego Arturo Hernández Fuentes");
var formattedRole = HTMLheaderRole.replace("%data%","Backend & AI Software Developer");
$('#header').prepend(formattedName);

var skills = ["python","fastapi","celery","mongodb","aws","ai engineering"];

var bio = {
	"name" : "Diego Arturo Hernández Fuentes",
	"role" : "Backend & AI Software Developer",
	"contacts" : {
		"email": "diegohdez12@gmail.com",
		"mobile" : "+52 221 187 2692",
		"github" : "diegohdez90",
		"linkedin" : "dahernandez90",
		"location" : "Puebla, Puebla, México"
	},
	"bioPic" : "./images/profile.svg",
  "welcomeMessage": "Full-stack developer with 9+ years across frontend, backend, mobile, and AI — delivering high-impact solutions with React, Node.js, Python, and cloud services, with a strong background in sharpening AI agent reasoning, context handling, and response accuracy.",
	"skills" : skills
};

bio.display=function(){
	$('#topContacts, #footerContacts').append(HTMLmobile.replace('%data%', bio.contacts.mobile));
	$('#topContacts, #footerContacts').append(HTMLemail.replace(/%data%/g, bio.contacts.email));
	$('#topContacts, #footerContacts').append(HTMLgithub.replace(/%data%/g, bio.contacts.github));
	$('#topContacts, #footerContacts').append(HTMLlinkedin.replace(/%data%/g, bio.contacts.linkedin));
	$('#topContacts, #footerContacts').append(HTMLlocation.replace('%data%', bio.contacts.location));
}

bio.display();

var formattedImg = HTMLbioPic.replace('%data%', bio.bioPic);
$('.flex-box-header').prepend(formattedImg);
$('.flex-box-header h1').append(formattedRole);
var images = `<div class='flex-box'>${awsCertifiedCloudPractitioner}${awsCloudQuestCloudPractitioner}</div>`;
$('#header').append(images);
var formattedMsg =  HTMLWelcomeMsg.replace('%data%', bio.welcomeMessage);
$('#header').append(formattedMsg);

var work = {

  "jobs": [
    {
      "employeer": "Blife",
      "title": "AI and Backend Developer",
      "dates": "October 2023- June 2026",
      "location": "Puebla, México",
      "description": "Maintained and enriched AI agent specifications to improve response accuracy and relevance when agents lacked context or drifted from user input, " +
        "and set up AI agents in VSCode with complementary documentation to optimize integration within the codebase. " +
        "Implemented backend data aggregations and form logic using <code>Python</code> and <code>GraphQL</code>, and built asynchronous multi-threaded data pipelines with " +
        "<code>concurrent.futures.ThreadPoolExecutor</code> to handle concurrent request processing efficiently. " +
        "<p>Conducted statistical data analysis and retrieval workflows in <code>JupyterLab</code>, filtering and processing sales data across multiple dimensions per manager " +
        "requirements, and queried the Google Analytics API dynamically for custom metrics and dimensions in reporting. Configured AWS S3 + CloudFront for secure sales report " +
        "storage and delivery.</p>" +
        "<p>Developed <code>FastAPI</code> services with <code>Celery</code> for background job queue processing, and set up CRON jobs for daily automated data processing and " +
        "analytics. Removed unused modules and packages to reduce RAM and GPU resource consumption on the EC2 instance, improving runtime efficiency.</p>" +
        "<p>Updated the GitHub Actions workflow to streamline dependency installation and automate PM2 service restarts on deployment for zero-downtime releases, and automated " +
        "server deployments to EC2 instances through GitHub Actions CI/CD pipelines.</p>"
    }, {
      "employeer": "Altimetrik Mexico",
      "title": "Engineer",
      "dates": "April 2022-July 2023",
      "location": "Puebla, México (Remote)",
      "description": "Built responsive UIs in <code>React</code> for a Bridge loan management application following Figma design specifications, and developed reusable React components with " +
        "<code>TypeScript</code>, enforcing type safety and improving maintainability across the codebase. " +
        "<p>Led UI enhancements and feature development in the Sandbox configuration tool, and implemented end-to-end tests to ensure UI stability and reduce regression bugs.</p>" +
        "<p>Participated in Agile ceremonies including daily standups and sprint planning, tracking tasks in Jira; collaborated with backend teams to integrate REST APIs and handle " +
        "complex data flows in the loan application interface. Leveraged Node.js tooling for bundling, local development server configuration, and build pipeline optimization to " +
        "support the React frontend.</p>"
    }, {
      "employeer": "Starnet IT Studios",
      "title": "Full Stack Developer",
      "dates": "October 2019- April 2022",
      "location": "Puebla, México",
      "description": "Implemented a full ERP platform for hotelier groups, including queries to retrieve and aggregate sales data by hotel property, and managed global UI state and user " +
        "interactions using <code>Vue.js</code>. Enforced security access control through backend middlewares and role-based permission systems. " +
        "<p>Led model migration processes and handled requested data rendering in PHP Blade templates integrated with React components, as part of an ERP platform supporting " +
        "WCAG accessibility widgets by account subscription. Managed user sessions using Bearer token authentication and JWT for secure API communication.</p>" +
        "<p>Built and maintained WordPress sites using Elementor with custom HTML5 and CSS3 for responsive layouts, and performed maintenance and optimization of React " +
        "applications in JavaScript and TypeScript, using <code>Node.js</code> and <code>Express.js</code> for backend API services — improving rendering performance, reducing " +
        "bundle size, and ensuring long-term code maintainability.</p>"
    }, {
      "employeer": "Procodific",
      "title": "Full Stack Developer",
      "dates": "August 2017-September 2019",
      "location": "Puebla, México (Remote)",
      "description": "Maintained and optimized <code>MongoDB</code> queries for data retrieval and reporting, and supported Fragment-based navigation in Android applications. " +
        "Developed React components bundled with Webpack and react-scripts, and built backend REST API services with Node.js and Express.js to support frontend data flows. " +
        "<p>Developed and maintained an internal <code>Django</code> and Django REST Framework intranet platform for budget management for Seguro Popular, implementing logic to " +
        "store global budgets and dynamically split them across projects, tasks, and goals — enabling tracking and monitoring of budget allocation across organizational areas.</p>" +
        "<p>Configured Sentry for exception handling and error monitoring, enabling the team to detect and triage runtime issues for prioritization in the next development cycle.</p>"
    }, {
      "employeer": "SIBEI. Soluciones Informáticas Basados en Internet",
      "title": "PHP Developer Jr.",
      "dates": "March 2016-August 2017",
      "location": "Puebla de Zaragoza",
      "description": "Implemented invoice generation from product quotations with selected features included, and designed and developed web applications for small businesses using HTML5 and " +
        "CSS3, including custom ERP functionality to publish and delete products and handle contact form submissions in vanilla PHP. " +
        "<p>Refactored and optimized PostgreSQL query structures to improve data retrieval performance and ensure correct result sets across reporting features, and integrated " +
        "Google Analytics tracking across product, catalog, carousel, and contact pages.</p>"
    }, {
      "employeer": "Veotek",
      "title": "Systems",
      "dates": "October 2015- February 2016",
      "location": "Puebla de Zaragoza",
      "description": "Developed web applications for small businesses with HTML5 and CSS3, including ERP features for product management and contact request handling."
    }
  ]
}


var projects = {
  projects: [{
      "title": "Local AI Processing Workstation",
      "dates": "2025 - 2026",
      "description": "Planned and built a local AI development workstation: an RTX 50-series GPU, WSL2 + Ubuntu 24.04, PyTorch built against the cu128 index for Blackwell/sm_120, Ollama, " +
        "and Open WebUI running in Docker for local model experimentation."
    },
    {
      "title": "Rasa Conversational AI Assistant",
      "dates": "2024-2025",
      "description": "Production conversational AI system built on Rasa (v3.6.15, Python 3.10.13) at Blife, featuring paginated product-selection forms, " +
        "a custom Alexa integration through an <code>AlexaConnector</code> class, and entity handling for location-based queries. " +
        "Runs alongside Ollama-based local model experimentation as part of the same AI workflow."
    },
    {
      "title": "Bridge Loan Management Application",
      "dates": "2022-2023",
      "description": "Loan management application built at Altimetrik Mexico: responsive <code>React</code>/<code>TypeScript</code> UI implemented from Figma specs, a reusable component " +
        "library with enforced type safety, end-to-end test coverage to prevent regressions, and REST API integration for complex loan-data flows."
    },
    {
      "title": "Mercatur Hotelier ERP Platform",
      "dates": "2019-2022",
      "description": "Full ERP platform for hotelier groups built at Starnet IT Studios: queries to retrieve and aggregate sales data by hotel property, global UI state managed with " +
        "<code>Vue.js</code>, role-based permission systems enforced through backend middleware, and PHP Blade templates integrated with React components to support WCAG " +
        "accessibility widgets by account subscription."
    },
    {
      "title": "Seguro Popular Budget Management Intranet",
      "dates": "2019",
      "description": "Internal budget management platform built at Procodific with <code>Django</code> and Django REST Framework, implementing logic to store global budgets and dynamically " +
        "split them across projects, tasks, and goals for tracking and monitoring budget allocation across organizational areas."
    },
    {
      "title": "Web Applications' Blog",
      "dates": "2012",
      "description": "A webpage built in Google App Engine to publish content about web technologies in HTML5, mobile development, and the frameworks and IDEs used to build them. " +
        "URL: http://diegohdez-appweb.appspot.com"
    },
    {
      "title": "Pizza App",
      "dates": "2012",
      "description": "Android application where clients can browse a pizza menu and place an order, which the server stores and removes from the active list once fulfilled."
    }, {
      "title": "Social Network Application",
      "dates": "2012",
      "description": "Android application to share text content, similar to Facebook."
    }
  ]
};

var education = {
	"schools" : [{
		"name" : "Benemérita Universidad Autónoma de Puebla",
		"degree" : "Engineer in Computer Science",
		"attendedYears" : "2009-2015",
		"location" : "Facultad de Ciencias de la Computación, BUAP",
		"date" : "2014",
		"majors" : ["ICC"]
	},{
		"name" : "Colegio de Bachilleres del Estado de Puebla Plantel 20",
		"degree" : "Bachelor",
		"attendedYears" : "2006 - 2009",
		"location" : "Puebla de Zaragoza",
		"date" : "2009",
		"majors" : ["TII"]
	}
	],
	"onlineCourses" : [
		{
			"title":"Introducción a las Aplicaciones Web",
			"school": "Benemérita Universidad Autónoma de Puebla",
			"date" : "June - July 2012"
		},
		{
			"title":"MTA: Database Administration Fundamentals",
			"school": "Benemérita Universidad Autónoma de Puebla",
			"date" : "June 2013",
			"url" : "https://goo.gl/C7007p"
		},
		{
			"title":"Big Data In Data Lakes",
			"school": "E=mc<sup>2</sup>",
			"date" : "May - June 2015",
			"url" : "https://goo.gl/S6wHNt"
		},
		{
			"title": "TOEFL ITP",
			"school": "Benemérita Universidad Autónoma de Puebla",
			"date" : "June 2015"
		},{
			"title": "Desarrollando con PHP y Microsoft Azure",
			"school": "Microsoft Virtual Academy",
			"date" : "December 2015",
			"url" : "https://goo.gl/CLVFP9"
		},
		{
			"title": "Migración de Bases de Datos de 11g a 12c",
			"school": "Benemérita Universidad Autónoma de Puebla",
			"date" : "March 2016",
			"url" : "https://goo.gl/sNvC7K"
		}
	]
}

if (skills.length>0) {
	$('#header').append(HTMLskillsStart);
	var formattedSkill = HTMLskills.replace("%data%", bio.skills[0])
	$('#skills').append(formattedSkill);
	formattedSkill = HTMLskills.replace("%data%", bio.skills[1])
	$('#skills').append(formattedSkill);
	formattedSkill = HTMLskills.replace("%data%", bio.skills[2])
	$('#skills').append(formattedSkill);
	formattedSkill = HTMLskills.replace("%data%", bio.skills[3])
	$('#skills').append(formattedSkill);
	formattedSkill = HTMLskills.replace("%data%", bio.skills[4])
	$('#skills').append(formattedSkill);
	formattedSkill = HTMLskills.replace("%data%", bio.skills[5])
	$('#skills').append(formattedSkill);
}

var displayWork = function () {
	if (work.jobs.length>0) {
		for (w in work.jobs){
			$('#workExperience').append(HTMLworkStart);

			var formattedEmployer = HTMLworkEmployer.replace('%data%', work.jobs[w].employeer);
			var formattedTitle = HTMLworkTitle.replace('%data%', work.jobs[w].title);
			var formattedDate = HTMLworkDates.replace('%data%', work.jobs[w].dates);
			var formattedLocation = HTMLworkLocation.replace('%data%', work.jobs[w].location);
			var formattedDescription = HTMLworkDescription.replace('%data%',work.jobs[w].description);
			formattedEmployerTitle = formattedEmployer + formattedTitle + formattedDate + formattedLocation + formattedDescription;

			$('.work-entry:last').append(formattedEmployerTitle);
		}
	}
}
displayWork();


var inName = function(){
	var name = bio.name;
	var tmpName = name.split(' ');
	var lName = tmpName[2].toUpperCase();
	lName += " " + tmpName[3].slice(0, 1) + '.';

	return tmpName[0] + " " + tmpName[1] + " " + lName;
}

projects.display = function() {
	var HTMLprojectStart = '<div class="project-entry"></div>';
	for(var p in projects.projects){
		$('#projects').append(HTMLprojectStart);
		var formattedTitle = HTMLprojectTitle.replace('%data%', projects.projects[p].title);
		$('.project-entry:last').append(formattedTitle);
		var formattedDates = HTMLprojectDates.replace('%data%', projects.projects[p].dates);
		$('.project-entry:last').append(formattedDates);
		var formattedDescription = HTMLprojectDescription.replace('%data%', projects.projects[p].description);
		$('.project-entry:last').append(formattedDescription);

		if (projects.projects[p].images!=undefined && projects.projects[p].images.length>0) {
			for(var img in projects.projects[p].images){
				var formattedImage = HTMLprojectImage.replace('%data%', projects.projects[p].images[img]);
				$('.project-entry:last').append(formattedDescription);
			}
		}
	}
}
projects.display();

education.display = function(){

	if (education.schools.length>0) {
		for(var s in education.schools){
			var school = education.schools[s];
			$('#education').append(HTMLschoolStart);
			$('.education-entry:last').append(HTMLschoolName.replace('%data%',school.name));
			$('.education-entry:last').append(HTMLschoolDegree.replace('%data%',school.degree));
			$('.education-entry:last').append(HTMLschoolDates.replace('%data%',school.attendedYears));
			$('.education-entry:last').append(HTMLschoolLocation.replace('%data%',school.location))
			for(var m in school.majors){
				var major = school.majors[m];
				$('.education-entry:last').append(HTMLschoolMajor.replace('%data%',major));
			}
		}
	}

	if (education.onlineCourses.length>0) {
		$('#education').append(HTMLonlineClasses);
		for (var o in education.onlineCourses) {
			var c = education.onlineCourses[o];
			$('#education').append(HTMLschoolStart);
			$('.education-entry:last').append(HTMLonlineTitle.replace('%data%',c.title));
			$('.education-entry:last').append(HTMLonlineSchool.replace('%data%',c.school));
			$('.education-entry:last').append(HTMLonlineDates.replace('%data%',c.date));
			if(c.url!==undefined) $('.education-entry:last').append(HTMLonlineURL.replace('%data%',c.url));
		}
	}
}
education.display();
