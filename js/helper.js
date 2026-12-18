/*

This file contains all of the code running in the background that makes resumeBuilder.js possible. We call these helper functions because they support your code in this course.

Cameron Pittman
*/


/*
These are HTML strings. resumeBuilder.js replaces the %data% placeholder text you see in them.
*/
var HTMLheaderName = '<div class="flex-box-header"><h1 id="name">%data%</h1></div>';
var HTMLheaderRole = '<small>%data%</small><hr/>';

var HTMLcontactGeneric = '<li class="flex-item"><span class="light-blue-50-text">%contact%</span><span class="white-text">%data%</span></li>';
var HTMLmobile = '<li class="flex-item"><i class="fa-solid fa-mobile fa-4x" style="color: #9FB4C9;"></i><span class="white-text">%data%</span></li>';
var HTMLemail = '<li class="flex-item"><span class="light-blue-50-text"><i class="fa-solid fa-envelope fa-4x"></i></span><span class="white-text"><a href="mailto:%data%">%data%</a></span></li>';
var HTMLgithub = '<li class="flex-item"><span class="light-blue-50-text"><i class="fa-brands fa-solid fa-github fa-4x"></i></span><span class="white-text"><a href="https://github.com/%data%" target="_blank">%data%</span></li>';
var HTMLlinkedin = '<li class="flex-item"><span class="light-blue-50-text"><i class="fa-brands fa-solid fa-linkedin fa-4x"></i></span><span class="white-text"><a href="https://mx.linkedin.com/in/%data%" target="_blank">%data%</a></span></li>';
var HTMLblog = '<li class="flex-item"><span class="light-blue-50-text">blog</span><span class="white-text">%data%</span></li>';
var HTMLlocation = '<li class="flex-item"><span class="light-blue-50-text"><i class="fa-solid fa-location-pin fa-4x"></i></span><span class="white-text">%data%</span></li>';

var HTMLbioPic = '<img src="%data%" class="biopic">';
var HTMLWelcomeMsg = '<span class="welcome-message">%data%</span>';

var HTMLskillsStart = '<h3 id="skillsH3">Skills at a Glance:</h3><ul id="skills" class="flex-box"></ul>';
var HTMLskills = '<li class="flex-item"><span class="white-text">%data%</span></li>';

var HTMLworkStart = '<div class="work-entry"></div>';
var HTMLworkEmployer = '<a href="#">%data%';
var HTMLworkTitle = ' - %data%</a>';
var HTMLworkDates = '<div class="date-text">%data%</div>';
var HTMLworkLocation = '<div class="location-text">%data%</div>';
var HTMLworkDescription = '<p><br>%data%</p>';

var HTMLprojectStart = '<div class="project-entry"></div>';
var HTMLprojectTitle = '<a href="#">%data%</a>';
var HTMLprojectDates = '<div class="date-text">%data%</div>';
var HTMLprojectDescription = '<p><br>%data%</p>';
var HTMLprojectImage = '<img src="%data%">';

var HTMLschoolStart = '<div class="education-entry"></div>';
var HTMLschoolName = '<a href="#">%data%';
var HTMLschoolDegree = ' -- %data%</a>';
var HTMLschoolDates = '<div class="date-text">%data%</div>';
var HTMLschoolLocation = '<div class="location-text">%data%</div>';
var HTMLschoolMajor = '<em><br>Major: %data%</em>';

var HTMLonlineClasses = '<h3>Online Classes</h3>';
var HTMLonlineTitle = '<a href="#">%data%';
var HTMLonlineSchool = ' - %data%</a>';
var HTMLonlineDates = '<div class="date-text">%data%</div>';
var HTMLonlineURL = '<br><a href="#">%data%</a>';
var awsCertifiedCloudPractitioner = "<div data-iframe-width='150' data-iframe-height='270' data-share-badge-id='053f5c7e-7d84-4ecb-962f-138b228a2aff' data-share-badge-host='https://www.credly.com'></div><script type='text/javascript' async src='//cdn.credly.com/assets/utilities/embed.js'></script>";
var awsCloudQuestCloudPractitioner = "<div data-iframe-width='150' data-iframe-height='270' data-share-badge-id='dd428e72-1f96-465a-b7cd-2fcb09e10ee7' data-share-badge-host='https://www.credly.com'></div><script type='text/javascript' async src='//cdn.credly.com/assets/utilities/embed.js'></script>"

/*
Hooks the Internationalize button up to inName(), defined in resumeBuilder.js.
*/
$(document).ready(function() {
  $('button').click(function() {
    var iName = inName() || function(){};
    $('#name').html(iName);
  });
});

/*
Click-location tracking, unrelated to the map and left as-is.
*/
clickLocations = [];

function logClicks(x, y) {
  clickLocations.push({
    x: x,
    y: y
  });
  console.log('x location: ' + x + '; y location: ' + y);
}

$(document).click(function(loc) {
  logClicks(loc.pageX, loc.pageY);
});
