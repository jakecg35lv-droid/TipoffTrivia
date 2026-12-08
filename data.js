// Tipoff Trivia — prompt + answer database
// Each prompt: id, d (easy|medium|hard), q (question), p (true = people, enables last-name matching),
// conf (leagues this prompt belongs to, for Unlimited packs: b1g sec acc b12 be mid), c (category, max 2 per Daily), ok (true = meets QUESTION_RULES.md), g (topic group: prompts sharing a group count as the same question),
// added (optional): first day the Daily may schedule it (YYYY-MM-DD). Set on every new batch, or the schedule replays
//   history with it and burns it in days nobody played.
// t: five tiers [Layup 10, Mid-Range 30, Three Ball 60, Deep Cut 85, Half Court 100].
// RULE: Half Court (last tier) holds exactly ONE super-niche answer per prompt.
// Each answer: "Primary|alias|alias". See QUESTION_RULES.md before adding prompts.

window.PROMPTS = [
  { id: "champs", d: "easy", ok: true, g: "title-schools", c: "school-titles", q: "Name a school that has won the NCAA men's national championship",
    t: [
      ["Duke", "Kentucky|UK", "North Carolina|UNC|Carolina|Tar Heels", "UCLA|Bruins", "Kansas|KU|Jayhawks"],
      ["UConn|Connecticut|Huskies", "Indiana|IU|Hoosiers", "Villanova|Nova", "Michigan State|MSU|Sparty", "Florida|UF|Gators", "Louisville", "Syracuse|Cuse", "Arizona", "Virginia|UVA", "Baylor", "Michigan"],
      ["Maryland", "Georgetown", "NC State|North Carolina State", "UNLV", "Ohio State|OSU", "Arkansas", "Marquette", "Cincinnati", "Wisconsin"],
      ["Oklahoma State|Oklahoma A&M", "Loyola Chicago|Loyola|Loyola-Chicago", "UTEP|Texas Western", "Oregon", "Stanford", "Utah", "San Francisco|USF", "Holy Cross", "La Salle", "Wyoming", "California|Cal"],
      ["CCNY|City College of New York|City College"]
    ] },
  { id: "bigten", d: "easy", ok: true, g: "conf-b1g", c: "conference", conf: ["b1g"], q: "Name a school that has been a member of the Big Ten in men's basketball",
    t: [
      ["Indiana|IU", "Michigan", "Michigan State|MSU", "Purdue", "Ohio State|OSU", "UCLA"],
      ["Illinois", "Iowa", "Wisconsin", "Maryland", "Oregon", "USC|Southern California"],
      ["Minnesota", "Nebraska", "Washington|UW", "Northwestern"],
      ["Penn State|PSU", "Rutgers"],
      ["Chicago|University of Chicago|UChicago"]
    ] },
  { id: "sec", d: "easy", ok: true, g: "conf-sec", c: "conference", conf: ["sec"], q: "Name a school that has been a member of the SEC in men's basketball",
    t: [
      ["Kentucky|UK", "Florida|UF", "Tennessee|Vols", "Alabama|Bama", "Auburn"],
      ["Arkansas", "LSU", "Texas|UT", "Georgia|UGA", "Missouri|Mizzou", "Texas A&M|TAMU|A&M"],
      ["Ole Miss|Mississippi", "Oklahoma|OU", "Mississippi State|Miss State", "South Carolina"],
      ["Vanderbilt|Vandy", "Georgia Tech", "Tulane"],
      ["Sewanee|University of the South"]
    ] },
  { id: "acc", d: "easy", ok: true, g: "conf-acc", c: "conference", conf: ["acc"], q: "Name a school that has been a member of the ACC in men's basketball",
    t: [
      ["Duke", "North Carolina|UNC", "Virginia|UVA", "Syracuse", "Louisville"],
      ["NC State|North Carolina State", "Wake Forest", "Miami", "Notre Dame", "Florida State|FSU", "Clemson", "Maryland"],
      ["Virginia Tech", "Pittsburgh|Pitt", "Georgia Tech", "Boston College|BC"],
      ["Stanford", "California|Cal", "SMU|Southern Methodist"],
      ["South Carolina"]
    ] },
  { id: "big12", d: "easy", ok: true, g: "conf-b12", c: "conference", conf: ["b12"], q: "Name a school that has been a member of the Big 12 in men's basketball",
    t: [
      ["Kansas|KU", "Houston", "Baylor", "Arizona", "Texas|UT", "Oklahoma|OU"],
      ["Iowa State|ISU", "Texas Tech", "West Virginia|WVU", "BYU|Brigham Young", "Kansas State|K-State", "Cincinnati", "Missouri|Mizzou", "Texas A&M|TAMU|A&M"],
      ["Oklahoma State", "Colorado", "Utah", "Arizona State|ASU", "Nebraska"],
      ["TCU|Texas Christian"],
      ["UCF|Central Florida"]
    ] },
  { id: "bigeast", d: "easy", ok: true, g: "conf-be", c: "conference", conf: ["be"], q: "Name a school that has been a member of the Big East in men's basketball",
    t: [
      ["UConn|Connecticut", "Villanova|Nova", "Georgetown", "Syracuse"],
      ["Marquette", "Creighton", "St. John's|St Johns|Saint Johns", "Xavier", "Butler", "Providence", "Louisville", "Pittsburgh|Pitt", "Notre Dame", "West Virginia|WVU", "Seton Hall"],
      ["Cincinnati", "Miami", "Boston College|BC", "Rutgers"],
      ["DePaul", "Virginia Tech"],
      ["South Florida|USF"]
    ] },
  { id: "ff2125", d: "easy", q: "Name a team that made the Final Four between 2021 and 2025",
    t: [
      ["Duke", "UConn|Connecticut", "Gonzaga", "Kansas", "North Carolina|UNC", "Houston", "Florida"],
      ["Baylor", "Villanova", "UCLA", "Purdue", "Auburn", "Alabama"],
      ["Miami", "NC State"],
      ["San Diego State|SDSU"],
      ["Florida Atlantic|FAU"]
    ] },
  { id: "ivy", d: "easy", q: "Name an Ivy League school",
    t: [
      ["Harvard", "Yale", "Princeton"],
      ["Penn|Pennsylvania|UPenn", "Columbia", "Cornell"],
      [],
      ["Brown"],
      ["Dartmouth"]
    ] },
  { id: "wildcats", d: "easy", q: "Name a Division I school nicknamed the Wildcats",
    t: [
      ["Kentucky", "Arizona", "Villanova"],
      ["Kansas State|K-State", "Northwestern", "Davidson"],
      [],
      ["Weber State", "New Hampshire|UNH", "Abilene Christian|ACU"],
      ["Bethune-Cookman|Bethune Cookman"]
    ] },
  { id: "tigers", d: "easy", q: "Name a Division I school nicknamed the Tigers",
    t: [
      ["LSU", "Auburn", "Memphis", "Missouri|Mizzou", "Clemson"],
      ["Princeton", "Towson"],
      ["Jackson State", "Grambling State|Grambling"],
      ["Tennessee State", "Texas Southern"],
      ["Pacific"]
    ] },
  { id: "wooden", d: "medium", p: true, ok: true, g: "npoy", c: "player-award", q: "Name a winner of the men's Wooden Award",
    t: [
      ["Larry Bird", "Michael Jordan", "Kevin Durant", "Zion Williamson|Zion", "Cooper Flagg", "Tim Duncan", "Anthony Davis", "Blake Griffin", "Cameron Boozer"],
      ["David Robinson", "Christian Laettner", "Shane Battier", "JJ Redick|J.J. Redick", "Tyler Hansbrough", "Jimmer Fredette|Jimmer", "Zach Edey", "Jalen Brunson", "Doug McDermott", "Buddy Hield", "Danny Manning", "Ralph Sampson", "Larry Johnson", "Kenyon Martin"],
      ["Chris Mullin", "Sean Elliott", "Elton Brand", "Antawn Jamison", "Marcus Camby", "Glenn Robinson|Big Dog", "Evan Turner", "Frank Kaminsky", "Trey Burke", "Andrew Bogut", "Luka Garza", "Ed O'Bannon", "Jason Williams|Jay Williams"],
      ["Danny Ainge", "Darrell Griffith", "Lionel Simmons", "Calbert Cheaney", "TJ Ford|T.J. Ford", "Jameer Nelson", "Frank Mason III|Frank Mason", "Obi Toppin", "Oscar Tshiebwe", "Walter Berry", "Marques Johnson"],
      ["Phil Ford"]
    ] },
  { id: "titlecoach", d: "medium", p: true, ok: true, g: "title-coaches", c: "coach-accomplishment", q: "Name a head coach who won an NCAA men's national title",
    t: [
      ["Mike Krzyzewski|Coach K", "John Wooden", "Dean Smith", "Bob Knight|Bobby Knight", "Roy Williams", "Tom Izzo", "Bill Self", "John Calipari", "Rick Pitino", "Jim Calhoun", "Dan Hurley", "Jim Boeheim", "Jay Wright", "Adolph Rupp"],
      ["Billy Donovan", "Tony Bennett", "Scott Drew", "Todd Golden", "Jim Valvano|Jimmy V", "Jerry Tarkanian|Tark", "John Thompson", "Lute Olson", "Gary Williams", "Kevin Ollie", "Tubby Smith", "Nolan Richardson", "Dusty May", "Denny Crum", "Larry Brown"],
      ["Rollie Massimino", "Steve Fisher", "Jud Heathcote", "Al McGuire", "Joe B. Hall|Joe Hall", "Jim Harrick", "Don Haskins", "Phog Allen|Forrest Allen", "Hank Iba"],
      ["Fred Taylor", "Pete Newell", "Frank McGuire", "Branch McCracken", "Ed Jucker", "Phil Woolpert", "George Ireland", "Nat Holman", "Howard Hobson", "Bud Foster", "Everett Dean", "Everett Shelton", "Doggie Julian|Alvin Julian", "Ken Loeffler"],
      ["Vadal Peterson"]
    ] },
  { id: "nopick", d: "medium", p: true, q: "Name a college player taken #1 overall in the NBA Draft (2000–2025)",
    t: [
      ["Zion Williamson", "Anthony Davis", "Cooper Flagg", "Kyrie Irving", "John Wall", "Blake Griffin", "Anthony Edwards"],
      ["Derrick Rose", "Karl-Anthony Towns|KAT|Karl Anthony Towns", "Andrew Wiggins", "Ben Simmons", "Paolo Banchero", "Cade Cunningham", "Greg Oden", "Deandre Ayton"],
      ["Markelle Fultz", "Kenyon Martin"],
      ["Anthony Bennett"],
      ["Andrew Bogut"]
    ] },
  { id: "mop", d: "medium", p: true, ok: true, g: "mop", c: "player-award", q: "Name a men's Final Four Most Outstanding Player",
    t: [
      ["Carmelo Anthony", "Anthony Davis", "Kemba Walker", "Magic Johnson", "Christian Laettner", "Lew Alcindor|Kareem Abdul-Jabbar|Kareem", "Bill Walton", "Patrick Ewing", "Hakeem Olajuwon|Akeem Olajuwon", "Isiah Thomas", "Jerry West", "Wilt Chamberlain"],
      ["Shane Battier", "Joakim Noah", "Shabazz Napier", "Mario Chalmers", "Tyus Jones", "Donte DiVincenzo", "Kyle Guy", "Juan Dixon", "Emeka Okafor", "Sean May", "Walter Clayton Jr.|Walter Clayton", "James Worthy", "Bill Russell", "Bill Bradley", "David Thompson", "Danny Manning", "Bobby Hurley", "Ed O'Bannon", "Elgin Baylor", "Jerry Lucas", "Glen Rice", "Richard Hamilton|Rip Hamilton", "Tony Delk", "Darrell Griffith", "Bob Kurland", "Clyde Lovellette", "Tom Gola"],
      ["Corey Brewer", "Kyle Singler", "Luke Hancock", "Ryan Arcidiacono", "Joel Berry II|Joel Berry", "Ochai Agbaji", "Adama Sanogo", "Tristen Newton", "Mateen Cleaves", "Elliot Cadeau", "Wayne Ellington", "Jared Butler", "Keith Smart", "Pervis Ellison", "Corliss Williamson", "Miles Simon", "Jeff Sheppard", "Sidney Wicks", "Walt Hazzard", "Kent Benson", "Jack Givens", "Ed Pinckney", "Alex Groza", "Art Heyman", "Donald Williams", "Anderson Hunt", "Butch Lee", "Richard Washington"],
      ["Jimmy Hull", "Marv Huffman", "John Kotz", "Howie Dallmar", "Ken Sailors", "George Kaftan", "Irwin Dambrot", "Bill Spivey", "B.H. Born|BH Born", "Hal Lear", "Paul Hogue", "Jerry Chambers", "Howard Porter"],
      ["Arnie Ferrin"]
    ] },
  { id: "bulldogs", d: "medium", q: "Name a Division I school nicknamed the Bulldogs",
    t: [
      ["Gonzaga|Zags", "Georgia|UGA", "Butler"],
      ["Mississippi State", "Drake", "Yale", "Fresno State"],
      ["Louisiana Tech|La Tech", "Samford", "The Citadel|Citadel", "Gardner-Webb|Gardner Webb"],
      ["UNC Asheville", "Alabama A&M", "South Carolina State"],
      ["Bryant"]
    ] },
  { id: "indiana", d: "medium", q: "Name a Division I basketball school in the state of Indiana",
    t: [
      ["Indiana|IU", "Purdue", "Notre Dame", "Butler"],
      ["Ball State", "Indiana State", "Valparaiso|Valpo"],
      ["Evansville", "Purdue Fort Wayne|PFW|IPFW|Fort Wayne"],
      ["IU Indianapolis|IU Indy|IUPUI"],
      ["Southern Indiana|USI"]
    ] },
  { id: "arenas", d: "medium", ok: true, g: "arenas", c: "arenas", q: "Name the home arena of a power-conference or Big East men's basketball program",
    t: [
      ["Cameron Indoor Stadium|Cameron Indoor|Cameron", "Allen Fieldhouse|Phog", "Rupp Arena|Rupp", "Pauley Pavilion|Pauley", "Dean Smith Center|Dean Dome|Smith Center", "Madison Square Garden|MSG|The Garden"],
      ["Assembly Hall|Simon Skjodt Assembly Hall", "Hinkle Fieldhouse|Hinkle", "Mackey Arena|Mackey", "Breslin Center|Breslin", "JMA Wireless Dome|Carrier Dome|JMA Dome", "KFC Yum! Center|Yum Center|KFC Yum Center", "McKale Center|McKale", "Kohl Center", "Gampel Pavilion|Gampel"],
      ["Hilton Coliseum|Hilton", "Crisler Center|Crisler Arena|Crisler", "Thompson-Boling Arena|Thompson Boling", "Bud Walton Arena|Bud Walton", "Fertitta Center", "Williams Arena|The Barn", "Value City Arena|Schottenstein Center|The Schott", "John Paul Jones Arena|JPJ", "Carver-Hawkeye Arena|Carver Hawkeye", "Pete Maravich Assembly Center|PMAC", "Marriott Center", "Littlejohn Coliseum|Littlejohn", "Finneran Pavilion", "Fiserv Forum"],
      ["Bramlage Coliseum|Bramlage", "Gallagher-Iba Arena|Gallagher Iba", "United Supermarkets Arena", "WVU Coliseum", "Huntsman Center", "Lloyd Noble Center", "Stegeman Coliseum", "Coleman Coliseum", "Neville Arena|Auburn Arena", "Humphrey Coliseum|The Hump", "Mizzou Arena", "Memorial Gymnasium|Memorial Gym", "Joel Coliseum|LJVM Coliseum|Lawrence Joel Coliseum", "Cassell Coliseum", "Petersen Events Center|The Pete", "Purcell Pavilion|Joyce Center", "Conte Forum", "Watsco Center", "Moody Coliseum", "Ferrell Center|Foster Pavilion", "Fifth Third Arena", "Cintas Center", "CHI Health Center", "Xfinity Center", "Pinnacle Bank Arena", "Welsh-Ryan Arena|Welsh Ryan", "Bryce Jordan Center", "Jersey Mike's Arena|RAC|Louis Brown Athletic Center", "Hec Edmundson Pavilion|Alaska Airlines Arena|Hec Ed", "Matthew Knight Arena", "Galen Center", "Moody Center", "Reed Arena", "O'Connell Center|Exactech Arena|O-Dome", "Colonial Life Arena", "McCamish Pavilion", "Tucker Center|Donald L. Tucker Center", "Haas Pavilion", "Maples Pavilion", "Prudential Center|The Rock", "Capital One Arena", "Wintrust Arena", "Amica Mutual Pavilion|Dunkin Donuts Center|The Dunk", "State Farm Center", "Addition Financial Arena", "Desert Financial Arena|Wells Fargo Arena", "Schollmaier Arena", "CU Events Center|Coors Events Center", "Carnesecca Arena|Alumni Hall", "Beasley Coliseum", "Rose Hill Gymnasium|Rose Hill Gym", "The Palestra|Palestra"],
      ["Gill Coliseum"]
    ] },
  { id: "gonzaga", d: "medium", p: true, conf: ["mid"], q: "Name a former Gonzaga player who reached the NBA",
    t: [
      ["John Stockton", "Chet Holmgren", "Domantas Sabonis", "Rui Hachimura", "Jalen Suggs", "Adam Morrison"],
      ["Kelly Olynyk", "Drew Timme", "Brandon Clarke", "Zach Collins", "Corey Kispert", "Andrew Nembhard"],
      ["Julian Strawther", "Ronny Turiaf", "Austin Daye", "Dan Dickau"],
      ["Jeremy Pargo", "Killian Tillie"],
      ["Robert Sacre"]
    ] },
  { id: "unbeaten", d: "medium", q: "Name a school that went undefeated AND won the national title",
    t: [
      ["Indiana|IU", "UCLA"],
      [],
      [],
      ["North Carolina|UNC"],
      ["San Francisco|USF"]
    ] },
  { id: "texas", d: "hard", q: "Name a Division I basketball school in the state of Texas",
    t: [
      ["Texas|UT", "Houston", "Baylor", "Texas Tech", "Texas A&M|TAMU"],
      ["TCU", "SMU"],
      ["Rice", "UTEP", "North Texas|UNT", "UTSA", "Texas State"],
      ["Sam Houston|Sam Houston State", "Stephen F. Austin|SFA|Stephen F Austin", "Abilene Christian|ACU", "Lamar", "UT Arlington|UTA", "Texas Southern", "Prairie View A&M|Prairie View", "Tarleton State|Tarleton", "UT Rio Grande Valley|UTRGV", "Texas A&M-Corpus Christi|Corpus Christi|TAMUCC", "Houston Christian|HCU|Houston Baptist", "Incarnate Word|UIW"],
      ["East Texas A&M|Texas A&M-Commerce"]
    ] },
  { id: "hbcu", d: "hard", q: "Name an HBCU with a Division I men's basketball program",
    t: [
      ["Howard", "Grambling State|Grambling", "Jackson State", "Southern|Southern University"],
      ["Norfolk State", "Hampton", "Florida A&M|FAMU", "North Carolina A&T|NC A&T", "Texas Southern", "Morgan State", "Alabama State", "Tennessee State", "Prairie View A&M|Prairie View"],
      ["Coppin State", "Alcorn State|Alcorn", "South Carolina State", "Bethune-Cookman", "Delaware State", "North Carolina Central|NC Central|NCCU", "Alabama A&M"],
      ["Mississippi Valley State|MVSU", "Arkansas-Pine Bluff|UAPB|Arkansas Pine Bluff"],
      ["Maryland Eastern Shore|UMES"]
    ] },
  { id: "upsets", d: "hard", conf: ["mid"], q: "Name a 15 or 16 seed that won an NCAA tournament game (through 2025)",
    t: [
      ["UMBC", "Fairleigh Dickinson|FDU", "Saint Peter's|St Peters|Saint Peters", "Florida Gulf Coast|FGCU|Dunk City"],
      ["Oral Roberts|ORU", "Princeton", "Middle Tennessee|MTSU|Middle Tennessee State", "Norfolk State", "Lehigh"],
      ["Hampton"],
      ["Coppin State", "Richmond"],
      ["Santa Clara"]
    ] },
  { id: "duke15", d: "hard", p: true, conf: ["acc"], q: "Name a player from Duke's 2015 national championship team",
    t: [
      ["Jahlil Okafor", "Tyus Jones", "Justise Winslow"],
      ["Grayson Allen", "Quinn Cook"],
      ["Matt Jones"],
      ["Amile Jefferson"],
      ["Marshall Plumlee"]
    ] },
  { id: "uconn", d: "hard", p: true, conf: ["be"], q: "Name a player from UConn's 2023 or 2024 national title team",
    t: [
      ["Donovan Clingan", "Tristen Newton", "Stephon Castle", "Jordan Hawkins", "Adama Sanogo"],
      ["Alex Karaban", "Cam Spencer", "Andre Jackson Jr.|Andre Jackson"],
      ["Hassan Diarra", "Samson Johnson", "Joey Calcaterra", "Nahiem Alleyne"],
      ["Solo Ball"],
      ["Jaylin Stewart"]
    ] },
  { id: "uk2010", d: "hard", p: true, conf: ["sec"], q: "Name a Kentucky player picked in the 1st round of the 2010 NBA Draft",
    t: [
      ["John Wall", "DeMarcus Cousins|Boogie Cousins|Boogie"],
      ["Eric Bledsoe"],
      [],
      ["Patrick Patterson"],
      ["Daniel Orton"]
    ] },
  { id: "gators25", d: "hard", p: true, conf: ["sec"], q: "Name a player from Florida's 2025 national championship team",
    t: [
      ["Walter Clayton Jr.|Walter Clayton"],
      ["Alijah Martin", "Will Richard", "Alex Condon"],
      ["Thomas Haugh", "Rueben Chinyelu", "Denzel Aberdeen"],
      ["Micah Handlogten"],
      ["Urban Klavzar"]
    ] },
  { id: "b1gchamps", d: "easy", conf: ["b1g"], q: "Name a current Big Ten school that has won a men's national title",
    t: [
      ["Indiana|IU", "Michigan State|MSU", "UCLA"],
      ["Michigan", "Maryland"],
      ["Ohio State|OSU", "Wisconsin"],
      [],
      ["Oregon"]
    ] },
  { id: "accchamps", d: "easy", conf: ["acc"], q: "Name a current ACC school that has won a men's national title",
    t: [
      ["Duke", "North Carolina|UNC"],
      ["Louisville", "Syracuse", "Virginia|UVA"],
      ["NC State|North Carolina State"],
      ["Stanford"],
      ["California|Cal"]
    ] },
  { id: "b12champs", d: "easy", conf: ["b12"], q: "Name a current Big 12 school that has won a men's national title",
    t: [
      ["Kansas|KU"],
      ["Arizona", "Baylor"],
      ["Cincinnati"],
      ["Oklahoma State|Oklahoma A&M"],
      ["Utah"]
    ] },
  { id: "bechamps", d: "easy", conf: ["be"], q: "Name a current Big East school that has won a men's national title",
    t: [
      ["UConn|Connecticut", "Villanova"],
      ["Georgetown"],
      [],
      [],
      ["Marquette"]
    ] },
  { id: "ff2426", d: "easy", q: "Name a team that made the men's Final Four from 2024 to 2026",
    t: [
      ["UConn|Connecticut", "Duke", "Michigan", "Florida"],
      ["Houston", "Purdue", "Arizona", "Auburn"],
      ["Alabama", "Illinois"],
      [],
      ["NC State|North Carolina State"]
    ] },
  { id: "huskies", d: "easy", q: "Name a Division I school nicknamed the Huskies",
    t: [
      ["UConn|Connecticut"],
      ["Washington|UW"],
      ["Northeastern"],
      ["Northern Illinois|NIU"],
      ["Houston Christian|HCU|Houston Baptist"]
    ] },
  { id: "rams", d: "easy", q: "Name a Division I school nicknamed the Rams",
    t: [
      ["VCU|Virginia Commonwealth"],
      ["Rhode Island|URI"],
      ["Colorado State"],
      [],
      ["Fordham"]
    ] },
  { id: "aggies", d: "easy", q: "Name a Division I school nicknamed the Aggies",
    t: [
      ["Texas A&M|TAMU"],
      ["Utah State"],
      ["New Mexico State|NMSU"],
      ["North Carolina A&T|NC A&T"],
      ["UC Davis"]
    ] },
  { id: "cougars", d: "easy", q: "Name a Division I school nicknamed the Cougars",
    t: [
      ["Houston", "BYU|Brigham Young"],
      ["Washington State|Wazzu"],
      ["Charleston|College of Charleston"],
      ["Chicago State"],
      ["SIU Edwardsville|SIUE|Southern Illinois Edwardsville"]
    ] },
  { id: "devils", d: "easy", q: "Name a D-I school whose nickname has 'Devil' or 'Demon' in it",
    t: [
      ["Duke"],
      ["Arizona State|ASU", "DePaul", "Wake Forest"],
      [],
      ["Central Connecticut|CCSU|Central Connecticut State"],
      ["Northwestern State"]
    ] },
  { id: "calipari", d: "easy", q: "Name a college John Calipari has been head coach at",
    t: [
      ["Kentucky|UK"],
      ["Memphis", "Arkansas"],
      [],
      [],
      ["UMass|Massachusetts"]
    ] },
  { id: "pitino", d: "easy", q: "Name a college Rick Pitino has been head coach at",
    t: [
      ["Kentucky|UK", "Louisville"],
      ["St. John's|St Johns"],
      ["Providence", "Iona"],
      [],
      ["Boston University|BU"]
    ] },
  { id: "knight", d: "easy", q: "Name a college Bob Knight was head coach at",
    t: [
      ["Indiana|IU"],
      ["Texas Tech"],
      [],
      [],
      ["Army|West Point"]
    ] },
  { id: "golden", d: "medium", q: "Name a D-I school whose nickname starts with 'Golden'",
    t: [
      ["Marquette", "Minnesota"],
      ["California|Cal", "Tulsa", "Southern Miss|Southern Mississippi"],
      ["Oral Roberts|ORU", "Kent State", "Oakland"],
      ["Tennessee Tech", "Arkansas-Pine Bluff|UAPB|Arkansas Pine Bluff"],
      ["Canisius"]
    ] },
  { id: "self", d: "medium", q: "Name a college Bill Self has been head coach at",
    t: [
      ["Kansas|KU"],
      ["Illinois"],
      ["Tulsa"],
      [],
      ["Oral Roberts|ORU"]
    ] },
  { id: "huggins", d: "medium", q: "Name a college Bob Huggins was head coach at",
    t: [
      ["West Virginia|WVU", "Cincinnati"],
      ["Kansas State|K-State"],
      ["Akron"],
      [],
      ["Walsh"]
    ] },
  { id: "hurley", d: "medium", q: "Name a college Dan Hurley has been head coach at",
    t: [
      ["UConn|Connecticut"],
      ["Rhode Island|URI"],
      [],
      [],
      ["Wagner"]
    ] },
  { id: "pearl", d: "medium", q: "Name a college Bruce Pearl has been head coach at",
    t: [
      ["Auburn"],
      ["Tennessee"],
      ["Milwaukee|UW-Milwaukee|Wisconsin-Milwaukee"],
      [],
      ["Southern Indiana|USI"]
    ] },
  { id: "lbrown", d: "medium", q: "Name a college Larry Brown was head coach at",
    t: [
      ["Kansas|KU"],
      ["UCLA"],
      [],
      [],
      ["SMU|Southern Methodist"]
    ] },
  { id: "ffcoach", d: "medium", p: true, q: "Name a head coach who took a team to the Final Four from 2021 to 2025",
    t: [
      ["Mike Krzyzewski|Coach K", "Bill Self", "Dan Hurley", "Mark Few", "Jay Wright"],
      ["Scott Drew", "Kelvin Sampson", "Hubert Davis", "Todd Golden", "Jon Scheyer", "Bruce Pearl", "Matt Painter", "Nate Oats"],
      ["Mick Cronin", "Jim Larranaga|Jim Larrañaga", "Dusty May", "Kevin Keatts"],
      [],
      ["Brian Dutcher"]
    ] },
  { id: "eleven", d: "medium", conf: ["mid"], q: "Name an 11 seed that reached the men's Final Four",
    t: [
      ["George Mason|GMU", "VCU|Virginia Commonwealth", "Loyola Chicago|Loyola"],
      ["UCLA", "NC State|North Carolina State"],
      [],
      [],
      ["LSU"]
    ] },
  { id: "ivywins", d: "medium", q: "Name an Ivy League school that won an NCAA tournament game from 2010 to 2025",
    t: [
      ["Princeton"],
      ["Yale", "Harvard"],
      [],
      [],
      ["Cornell"]
    ] },
  { id: "ohio", d: "medium", q: "Name a Division I basketball school in the state of Ohio",
    t: [
      ["Ohio State|OSU", "Cincinnati", "Xavier", "Dayton"],
      ["Akron", "Kent State", "Ohio|Ohio University|Ohio U", "Toledo"],
      ["Miami (OH)|Miami Ohio|Miami", "Bowling Green|BGSU", "Wright State"],
      ["Cleveland State"],
      ["Youngstown State|YSU"]
    ] },
  { id: "uk12", d: "medium", p: true, conf: ["sec"], q: "Name a player from Kentucky's 2012 national championship team",
    t: [
      ["Anthony Davis", "Michael Kidd-Gilchrist|MKG|Kidd-Gilchrist"],
      ["Terrence Jones", "Marquis Teague", "Doron Lamb"],
      ["Darius Miller", "Kyle Wiltjer"],
      [],
      ["Eloy Vargas"]
    ] },
  { id: "nova18", d: "medium", p: true, conf: ["be"], q: "Name a player from Villanova's 2018 national championship team",
    t: [
      ["Jalen Brunson", "Mikal Bridges", "Donte DiVincenzo"],
      ["Collin Gillespie", "Eric Paschall", "Omari Spellman"],
      ["Phil Booth"],
      [],
      ["Dhamir Cosby-Roundtree|Cosby-Roundtree"]
    ] },
  { id: "mich26", d: "medium", p: true, conf: ["b1g"], q: "Name a player from Michigan's 2026 national championship team",
    t: [
      ["Yaxel Lendeborg", "Elliot Cadeau"],
      ["Aday Mara", "Morez Johnson Jr.|Morez Johnson"],
      ["Nimari Burnett", "Roddy Gayle Jr.|Roddy Gayle"],
      ["Trey McKenney"],
      ["Will Tschetter"]
    ] },
  { id: "loyola18", d: "medium", p: true, conf: ["mid"], q: "Name a player or coach from Loyola Chicago's 2018 Final Four run",
    t: [
      ["Sister Jean|Sister Jean Dolores-Schmidt", "Porter Moser"],
      ["Clayton Custer", "Marques Townes", "Donte Ingram"],
      ["Cameron Krutwig", "Ben Richardson"],
      ["Aundre Jackson"],
      ["Lucas Williamson"]
    ] },
  { id: "umbc18", d: "medium", p: true, conf: ["acc","mid"], q: "Name a player or coach from UMBC's 2018 team that beat No. 1 Virginia",
    t: [
      ["Ryan Odom"],
      ["Jairus Lyles"],
      ["K.J. Maura|KJ Maura", "Joe Sherburne"],
      ["Arkel Lamar", "Jourdan Grant"],
      ["Daniel Akin"]
    ] },
  { id: "fgcu13", d: "medium", p: true, conf: ["mid"], q: "Name a player or coach from Florida Gulf Coast's 2013 'Dunk City' team",
    t: [
      ["Andy Enfield"],
      ["Sherwood Brown", "Brett Comer"],
      ["Chase Fieler", "Bernard Thompson"],
      ["Eric McKnight"],
      ["Christophe Varidel"]
    ] },
  { id: "speters22", d: "medium", p: true, conf: ["mid"], q: "Name a player or coach from Saint Peter's 2022 Elite Eight team",
    t: [
      ["Shaheen Holloway", "Doug Edert"],
      ["Daryl Banks III|Daryl Banks", "KC Ndefo|K.C. Ndefo"],
      ["Matthew Lee", "Fousseyni Drame"],
      ["Hassan Drame"],
      ["Clarence Rupert"]
    ] },
  { id: "butler10", d: "medium", p: true, conf: ["be"], q: "Name a player or coach from Butler's 2010 national runner-up team",
    t: [
      ["Gordon Hayward", "Brad Stevens"],
      ["Shelvin Mack", "Matt Howard"],
      ["Ronald Nored", "Willie Veasley"],
      ["Zach Hahn", "Shawn Vanzant"],
      ["Avery Jukes"]
    ] },
  { id: "nc", d: "hard", q: "Name a Division I basketball school in North Carolina",
    t: [
      ["Duke", "North Carolina|UNC", "NC State|North Carolina State", "Wake Forest"],
      ["Davidson", "Charlotte", "UNC Wilmington|UNCW"],
      ["Appalachian State|App State", "East Carolina|ECU", "UNC Greensboro|UNCG", "High Point", "Elon", "UNC Asheville"],
      ["Campbell", "Gardner-Webb|Gardner Webb", "Western Carolina", "North Carolina A&T|NC A&T", "North Carolina Central|NC Central|NCCU"],
      ["Queens|Queens University"]
    ] },
  { id: "cali", d: "hard", q: "Name a Division I basketball school in California",
    t: [
      ["UCLA", "USC|Southern California", "Stanford", "California|Cal"],
      ["San Diego State|SDSU", "Saint Mary's|St Marys", "San Francisco|USF", "Santa Clara"],
      ["Pepperdine", "Loyola Marymount|LMU", "San Diego|USD", "Fresno State", "Long Beach State|LBSU", "UC Irvine|UCI", "UC Santa Barbara|UCSB"],
      ["San Jose State|SJSU", "Cal State Fullerton|Fullerton", "Cal State Northridge|CSUN", "Cal Poly", "UC Davis", "UC Riverside|UCR", "UC San Diego|UCSD", "Pacific", "Sacramento State|Sac State", "Cal Baptist|California Baptist|CBU"],
      ["Cal State Bakersfield|CSUB|Bakersfield"]
    ] },
  { id: "newyork", d: "hard", q: "Name a Division I basketball school in New York State",
    t: [
      ["Syracuse", "St. John's|St Johns"],
      ["Iona", "St. Bonaventure|St Bonaventure|Bonnies", "Siena", "Buffalo"],
      ["Fordham", "Hofstra", "Stony Brook", "Columbia", "Cornell", "Manhattan", "Marist", "Army|West Point"],
      ["Albany|UAlbany", "Binghamton", "Niagara", "Canisius", "Colgate", "LIU|Long Island", "Wagner"],
      ["Le Moyne"]
    ] },
  { id: "unc17", d: "hard", p: true, conf: ["acc"], q: "Name a player from North Carolina's 2017 national championship team",
    t: [
      ["Joel Berry II|Joel Berry", "Justin Jackson"],
      ["Kennedy Meeks", "Isaiah Hicks", "Theo Pinson"],
      ["Luke Maye", "Tony Bradley"],
      ["Seventh Woods"],
      ["Nate Britt"]
    ] },
  { id: "duke10", d: "hard", p: true, conf: ["acc"], q: "Name a player from Duke's 2010 national championship team",
    t: [
      ["Jon Scheyer", "Kyle Singler", "Nolan Smith"],
      ["Brian Zoubek", "Mason Plumlee"],
      ["Lance Thomas", "Miles Plumlee"],
      [],
      ["Andre Dawkins"]
    ] },
  { id: "uconn11", d: "hard", p: true, conf: ["be"], q: "Name a player from UConn's 2011 national championship team",
    t: [
      ["Kemba Walker"],
      ["Jeremy Lamb", "Shabazz Napier"],
      ["Alex Oriakhi", "Roscoe Smith"],
      ["Niels Giffey", "Tyler Olander", "Jamal Coombs-McDaniel", "Donnell Beverly"],
      ["Charles Okwandu"]
    ] },
  { id: "uconn14", d: "hard", p: true, conf: ["be"], q: "Name a player from UConn's 2014 national championship team",
    t: [
      ["Shabazz Napier"],
      ["Ryan Boatright", "DeAndre Daniels"],
      ["Niels Giffey", "Amida Brimah", "Phillip Nolan"],
      ["Lasan Kromah", "Omar Calhoun", "Kentan Facey"],
      ["Terrence Samuel"]
    ] },
  { id: "lou13", d: "hard", p: true, conf: ["acc"], q: "Name a player from Louisville's 2013 title team (later vacated)",
    t: [
      ["Russ Smith|Russdiculous", "Peyton Siva"],
      ["Gorgui Dieng", "Luke Hancock", "Kevin Ware"],
      ["Chane Behanan", "Montrezl Harrell", "Wayne Blackshear"],
      [],
      ["Stephan Van Treese|Van Treese"]
    ] },
  { id: "ku22", d: "hard", p: true, conf: ["b12"], q: "Name a player from Kansas's 2022 national championship team",
    t: [
      ["Ochai Agbaji"],
      ["Christian Braun", "Jalen Wilson", "David McCormack"],
      ["Remy Martin", "Dajuan Harris Jr.|Dajuan Harris"],
      ["Mitch Lightfoot", "KJ Adams|K.J. Adams", "Joseph Yesufu"],
      ["Jalen Coleman-Lands|Coleman-Lands"]
    ] },
  { id: "nova16", d: "hard", p: true, conf: ["be"], q: "Name a player from Villanova's 2016 national championship team",
    t: [
      ["Kris Jenkins", "Ryan Arcidiacono", "Josh Hart"],
      ["Jalen Brunson", "Mikal Bridges"],
      ["Daniel Ochefu", "Phil Booth"],
      [],
      ["Darryl Reynolds"]
    ] },
  { id: "uva19", d: "hard", p: true, conf: ["acc"], q: "Name a player from Virginia's 2019 national championship team",
    t: [
      ["Kyle Guy", "De'Andre Hunter|DeAndre Hunter", "Ty Jerome"],
      ["Mamadi Diakite"],
      ["Braxton Key", "Kihei Clark"],
      ["Jay Huff"],
      ["Jack Salt"]
    ] },
  { id: "baylor21", d: "hard", p: true, conf: ["b12"], q: "Name a player from Baylor's 2021 national championship team",
    t: [
      ["Jared Butler", "Davion Mitchell"],
      ["MaCio Teague", "Mark Vital"],
      ["Adam Flagler", "Matthew Mayer"],
      ["Jonathan Tchamwa Tchatchoua|Tchamwa Tchatchoua"],
      ["Flo Thamba"]
    ] },
  { id: "prince23", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from Princeton's 2023 Sweet 16 team",
    t: [
      ["Mitch Henderson"],
      ["Tosan Evbuomwan", "Ryan Langborg"],
      ["Blake Peters", "Matt Allocco", "Caden Pierce"],
      ["Xaivian Lee"],
      ["Keeshawn Kellman"]
    ] },
  { id: "wvu10", d: "hard", p: true, conf: ["b12"], q: "Name a player or coach from West Virginia's 2010 Final Four team",
    t: [
      ["Da'Sean Butler|Da Sean Butler|Dasean Butler", "Bob Huggins"],
      ["Devin Ebanks", "Kevin Jones", "Joe Mazzulla", "Truck Bryant|Darryl Bryant"],
      ["Wellington Smith", "John Flowers", "Deniz Kilicli"],
      ["Cam Thoroughman", "Dalton Pepper"],
      ["Casey Mitchell"]
    ] },
  { id: "msu10", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from Michigan State's 2010 Final Four team",
    t: [
      ["Tom Izzo", "Draymond Green", "Kalin Lucas"],
      ["Durrell Summers", "Raymar Morgan", "Korie Lucious"],
      ["Delvon Roe", "Chris Allen", "Derrick Nix"],
      ["Austin Thornton", "Garrick Sherman"],
      ["Mike Kebler"]
    ] },
  { id: "uk11", d: "hard", p: true, conf: ["sec"], q: "Name a player from Kentucky's 2011 Final Four team",
    t: [
      ["Brandon Knight", "Terrence Jones"],
      ["Doron Lamb", "DeAndre Liggins", "Darius Miller", "Josh Harrellson"],
      ["Eloy Vargas", "Stacey Poole"],
      ["Jon Hood", "Jarrod Polson"],
      ["Twany Beckham"]
    ] },
  { id: "butler11", d: "hard", p: true, conf: ["be"], q: "Name a player or coach from Butler's 2011 national runner-up team",
    t: [
      ["Brad Stevens", "Shelvin Mack", "Matt Howard"],
      ["Ronald Nored", "Andrew Smith", "Shawn Vanzant"],
      ["Khyle Marshall", "Chase Stigall", "Zach Hahn"],
      ["Garrett Butcher", "Chrishawn Hopkins"],
      ["Emerson Kampen"]
    ] },
  { id: "vcu11", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from VCU's 2011 First Four-to-Final Four team",
    t: [
      ["Shaka Smart"],
      ["Jamie Skeen", "Joey Rodriguez", "Bradford Burgess", "Brandon Rozzell"],
      ["Ed Nixon", "Juvonte Reddic", "Darius Theus"],
      ["Rob Brandenberg", "Toby Veal"],
      ["D.J. Haley|DJ Haley"]
    ] },
  { id: "osu12", d: "hard", p: true, conf: ["b1g"], q: "Name a player from Ohio State's 2012 Final Four team",
    t: [
      ["Jared Sullinger", "Aaron Craft"],
      ["Deshaun Thomas", "William Buford", "Lenzelle Smith Jr.|Lenzelle Smith"],
      ["Sam Thompson", "Evan Ravenel", "Amir Williams", "Shannon Scott"],
      ["LaQuinton Ross", "Jordan Sibert"],
      ["J.D. Weatherspoon|JD Weatherspoon"]
    ] },
  { id: "ku12", d: "hard", p: true, conf: ["b12"], q: "Name a player or coach from Kansas's 2012 national runner-up team",
    t: [
      ["Thomas Robinson", "Tyshawn Taylor", "Bill Self"],
      ["Jeff Withey", "Elijah Johnson", "Travis Releford"],
      ["Conner Teahan", "Kevin Young"],
      ["Naadir Tharpe", "Justin Wesley"],
      ["Jordan Juenemann"]
    ] },
  { id: "lou12", d: "hard", p: true, conf: ["acc"], q: "Name a player or coach from Louisville's 2012 Final Four team",
    t: [
      ["Rick Pitino", "Peyton Siva", "Russ Smith", "Gorgui Dieng"],
      ["Chane Behanan", "Kyle Kuric", "Chris Smith"],
      ["Wayne Blackshear", "Elisha Justice"],
      [],
      ["Stephan Van Treese"]
    ] },
  { id: "mich13", d: "medium", p: true, conf: ["b1g"], q: "Name a player from Michigan's 2013 national runner-up team",
    t: [
      ["Trey Burke", "Tim Hardaway Jr.|Tim Hardaway"],
      ["Mitch McGary", "Glenn Robinson III|Glenn Robinson", "Nik Stauskas"],
      ["Spike Albrecht", "Jordan Morgan", "Caris LeVert"],
      ["Jon Horford", "Max Bielfeldt"],
      ["Josh Bartelstein"]
    ] },
  { id: "wichita13", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from Wichita State's 2013 Final Four team",
    t: [
      ["Gregg Marshall", "Fred VanVleet", "Cleanthony Early"],
      ["Ron Baker", "Malcolm Armstead", "Carl Hall"],
      ["Tekele Cotton", "Demetric Williams", "Ehimen Orukpe"],
      ["Chadrack Lufile", "Jake White"],
      ["Nick Wiggins"]
    ] },
  { id: "uk14", d: "medium", p: true, conf: ["sec"], q: "Name a player from Kentucky's 2014 national runner-up team",
    t: [
      ["Julius Randle", "Aaron Harrison", "Andrew Harrison"],
      ["James Young", "Willie Cauley-Stein|Cauley-Stein", "Alex Poythress"],
      ["Dakari Johnson", "Marcus Lee", "Jarrod Polson"],
      ["Dominique Hawkins", "Derek Willis"],
      ["Jon Hood"]
    ] },
  { id: "uf14", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Florida's 2014 Final Four team",
    t: [
      ["Billy Donovan", "Scottie Wilbekin", "Patric Young"],
      ["Casey Prather", "Michael Frazier II|Michael Frazier", "Dorian Finney-Smith|Finney-Smith", "Will Yeguete"],
      ["Kasey Hill", "Chris Walker"],
      ["DeVon Walker"],
      ["Jacob Kurtz"]
    ] },
  { id: "uk15", d: "medium", p: true, conf: ["sec"], q: "Name a player from Kentucky's 38-1 team (2014–15)",
    t: [
      ["Karl-Anthony Towns|Karl Anthony Towns|KAT", "Devin Booker", "Willie Cauley-Stein|Cauley-Stein"],
      ["Andrew Harrison", "Aaron Harrison", "Trey Lyles", "Tyler Ulis"],
      ["Dakari Johnson", "Alex Poythress", "Marcus Lee"],
      ["Dominique Hawkins"],
      ["Derek Willis"]
    ] },
  { id: "wisc15", d: "medium", p: true, conf: ["b1g"], q: "Name a player or coach from Wisconsin's 2015 national runner-up team",
    t: [
      ["Frank Kaminsky", "Sam Dekker", "Bo Ryan"],
      ["Nigel Hayes", "Bronson Koenig", "Josh Gasser"],
      ["Traevon Jackson", "Duje Dukan"],
      ["Zak Showalter", "Vitto Brown"],
      ["Jordan Hill"]
    ] },
  { id: "msu15", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from Michigan State's 2015 Final Four team",
    t: [
      ["Tom Izzo", "Denzel Valentine", "Travis Trice"],
      ["Branden Dawson", "Matt Costello", "Lourawls Nairn|Tum Tum Nairn"],
      ["Gavin Schilling", "Marvin Clark Jr.|Marvin Clark", "Javon Bess"],
      ["Alvin Ellis III|Alvin Ellis"],
      ["Colby Wollenman"]
    ] },
  { id: "cuse16", d: "hard", p: true, conf: ["acc"], q: "Name a player or coach from Syracuse's 2016 Final Four team (a 10 seed)",
    t: [
      ["Jim Boeheim", "Malachi Richardson", "Michael Gbinije"],
      ["Tyler Lydon", "Trevor Cooney", "Tyler Roberson"],
      ["Dajuan Coleman", "Frank Howard"],
      ["Mike Hopkins"],
      ["Chinonso Obokoh"]
    ] },
  { id: "ou16", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Oklahoma's 2016 Final Four team",
    t: [
      ["Buddy Hield", "Lon Kruger"],
      ["Isaiah Cousins", "Jordan Woodard", "Ryan Spangler"],
      ["Khadeem Lattin", "Christian James", "Dante Buford"],
      ["Rashard Odomes", "Akolda Manyang"],
      ["Dinjiyl Walker"]
    ] },
  { id: "ku17", d: "medium", p: true, conf: ["b12"], q: "Name a player or coach from Kansas's 2016–17 team (Frank Mason's Player of the Year season)",
    t: [
      ["Frank Mason III|Frank Mason", "Josh Jackson", "Bill Self"],
      ["Devonte' Graham|Devonte Graham", "Landen Lucas", "Svi Mykhailiuk|Sviatoslav Mykhailiuk"],
      ["Lagerald Vick", "Carlton Bragg", "Udoka Azubuike"],
      ["Mitch Lightfoot", "Dwight Coleby"],
      ["Tyler Self"]
    ] },
  { id: "uk17", d: "medium", p: true, conf: ["sec"], q: "Name a player from Kentucky's 2016–17 team (Fox, Monk & Bam)",
    t: [
      ["De'Aaron Fox|DeAaron Fox", "Malik Monk", "Bam Adebayo|Edrice Adebayo"],
      ["Isaiah Briscoe", "Derek Willis", "Wenyen Gabriel"],
      ["Dominique Hawkins", "Sacha Killeya-Jones", "Mychal Mulder"],
      ["Isaac Humphries", "Tai Wynyard"],
      ["Brad Calipari"]
    ] },
  { id: "gonzaga17", d: "medium", p: true, conf: ["mid"], q: "Name a player or coach from Gonzaga's 2017 national runner-up team",
    t: [
      ["Mark Few", "Nigel Williams-Goss|Williams-Goss", "Przemek Karnowski"],
      ["Zach Collins", "Jordan Mathews", "Johnathan Williams", "Josh Perkins"],
      ["Killian Tillie", "Silas Melson"],
      ["Rui Hachimura", "Jeremy Jones"],
      ["Ryan Edwards"]
    ] },
  { id: "oregon17", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from Oregon's 2017 Final Four team",
    t: [
      ["Dana Altman", "Dillon Brooks", "Tyler Dorsey", "Jordan Bell"],
      ["Chris Boucher", "Payton Pritchard"],
      ["Dylan Ennis", "Casey Benson"],
      ["Keith Smith", "Kavell Bigby-Williams"],
      ["Roman Sorkin"]
    ] },
  { id: "sc17", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from South Carolina's 2017 Final Four team",
    t: [
      ["Frank Martin", "Sindarius Thornwell"],
      ["PJ Dozier|P.J. Dozier", "Chris Silva", "Duane Notice"],
      ["Maik Kotsar", "Rakym Felder"],
      ["Hassani Gravett", "Justin McKie"],
      ["Sedee Keita"]
    ] },
  { id: "ku18", d: "hard", p: true, conf: ["b12"], q: "Name a player from Kansas's 2018 Final Four team",
    t: [
      ["Devonte' Graham|Devonte Graham", "Svi Mykhailiuk|Sviatoslav Mykhailiuk"],
      ["Malik Newman", "Udoka Azubuike", "Lagerald Vick"],
      ["Silvio De Sousa", "Marcus Garrett", "Mitch Lightfoot"],
      ["Clay Young", "Sam Cunliffe"],
      ["Chris Teahan"]
    ] },
  { id: "mich18", d: "medium", p: true, conf: ["b1g"], q: "Name a player from Michigan's 2018 national runner-up team",
    t: [
      ["Moritz Wagner", "Charles Matthews"],
      ["Muhammad-Ali Abdur-Rahkman|Abdur-Rahkman", "Zavier Simpson", "Duncan Robinson"],
      ["Jordan Poole", "Isaiah Livers", "Jon Teske"],
      ["Eli Brooks", "Ibi Watson"],
      ["Jaaron Simmons"]
    ] },
  { id: "uva18", d: "hard", p: true, conf: ["acc","mid"], q: "Name a player or coach from the 2017–18 Virginia team that lost to UMBC",
    t: [
      ["Tony Bennett", "Kyle Guy", "De'Andre Hunter|DeAndre Hunter"],
      ["Ty Jerome", "Devon Hall", "Isaiah Wilkins"],
      ["Mamadi Diakite", "Jack Salt", "Nigel Johnson"],
      ["Jay Huff", "Marco Anthony"],
      ["Francesco Badocchi"]
    ] },
  { id: "duke19", d: "medium", p: true, conf: ["acc"], q: "Name a Duke teammate of Zion Williamson (2018–19)",
    t: [
      ["RJ Barrett|R.J. Barrett", "Cam Reddish"],
      ["Tre Jones", "Marques Bolden", "Javin DeLaurier"],
      ["Jack White", "Alex O'Connell", "Jordan Goldwire"],
      ["Joey Baker", "Antonio Vrankovic"],
      ["Mike Buckmire"]
    ] },
  { id: "ttu19", d: "hard", p: true, conf: ["b12"], q: "Name a player or coach from Texas Tech's 2019 national runner-up team",
    t: [
      ["Jarrett Culver", "Chris Beard"],
      ["Matt Mooney", "Davide Moretti", "Tariq Owens"],
      ["Norense Odiase", "Brandone Francis", "Kyler Edwards"],
      ["Deshawn Corprew", "Avery Benson"],
      ["Andrei Savrasov"]
    ] },
  { id: "auburn19", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Auburn's 2019 Final Four team",
    t: [
      ["Bruce Pearl", "Bryce Brown", "Jared Harper"],
      ["Chuma Okeke", "Anfernee McLemore", "Samir Doughty"],
      ["Malik Dunbar", "Horace Spencer", "Austin Wiley"],
      ["Danjel Purifoy"],
      ["J'Von McCormick|JVon McCormick"]
    ] },
  { id: "msu19", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from Michigan State's 2019 Final Four team",
    t: [
      ["Tom Izzo", "Cassius Winston"],
      ["Nick Ward", "Xavier Tillman", "Matt McQuaid", "Kenny Goins"],
      ["Aaron Henry", "Gabe Brown", "Joshua Langford"],
      ["Kyle Ahrens", "Foster Loyer"],
      ["Thomas Kithier"]
    ] },
  { id: "tenn19", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Tennessee's 2018–19 team (Grant Williams era)",
    t: [
      ["Grant Williams", "Admiral Schofield", "Rick Barnes"],
      ["Jordan Bone", "Lamonte Turner", "Jordan Bowden", "Kyle Alexander"],
      ["Yves Pons", "John Fulkerson"],
      ["Jalen Johnson"],
      ["Derrick Walker"]
    ] },
  { id: "zags21", d: "medium", p: true, conf: ["mid"], q: "Name a player or coach from Gonzaga's 2021 team (31–0 before the title game)",
    t: [
      ["Jalen Suggs", "Drew Timme", "Corey Kispert", "Mark Few"],
      ["Joel Ayayi", "Andrew Nembhard"],
      ["Anton Watson", "Aaron Cook"],
      ["Julian Strawther", "Dominick Harris"],
      ["Oumar Ballo"]
    ] },
  { id: "hou21", d: "hard", p: true, conf: ["b12"], q: "Name a player or coach from Houston's 2021 Final Four team",
    t: [
      ["Kelvin Sampson", "Quentin Grimes", "Marcus Sasser"],
      ["DeJon Jarreau", "Justin Gorham", "Fabian White Jr.|Fabian White"],
      ["Tramon Mark", "Reggie Chaney", "Brison Gresham"],
      ["J'Wan Roberts|JWan Roberts", "Jamal Shead"],
      ["Cameron Tyson"]
    ] },
  { id: "ucla21", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from UCLA's 2021 First Four-to-Final Four team",
    t: [
      ["Johnny Juzang", "Mick Cronin", "Jaime Jaquez Jr.|Jaime Jaquez"],
      ["Tyger Campbell", "Jules Bernard", "Cody Riley"],
      ["Jaylen Clark", "Kenneth Nwuba", "Mac Etienne"],
      ["David Singleton"],
      ["Jake Kyman"]
    ] },
  { id: "iowa21", d: "hard", p: true, conf: ["b1g"], q: "Name a player or coach from Iowa's 2020–21 team (Luka Garza's Player of the Year season)",
    t: [
      ["Luka Garza", "Fran McCaffery"],
      ["Joe Wieskamp", "Jordan Bohannon", "CJ Fredrick|C.J. Fredrick", "Keegan Murray"],
      ["Jack Nunge", "Connor McCaffery", "Joe Toussaint", "Patrick McCaffery"],
      ["Ahron Ulis", "Tony Perkins"],
      ["Josh Ogundele"]
    ] },
  { id: "oru21", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from Oral Roberts' 2021 Sweet 16 team (a 15 seed)",
    t: [
      ["Max Abmas"],
      ["Kevin Obanor", "Paul Mills"],
      ["DeShang Weaver", "Elijah Lufile"],
      ["R.J. Glasper|RJ Glasper", "Carlos Jurgens"],
      ["Francis Lacis"]
    ] },
  { id: "duke22", d: "medium", p: true, conf: ["acc"], q: "Name a player or coach from Duke's 2022 Final Four team (Coach K's last)",
    t: [
      ["Paolo Banchero", "Mike Krzyzewski|Coach K"],
      ["Mark Williams", "AJ Griffin|A.J. Griffin", "Wendell Moore Jr.|Wendell Moore", "Jeremy Roach", "Trevor Keels"],
      ["Theo John", "Joey Baker"],
      ["Bates Jones", "Jaylen Blakes"],
      ["Keenan Worthington"]
    ] },
  { id: "unc22", d: "medium", p: true, conf: ["acc"], q: "Name a player or coach from North Carolina's 2022 national runner-up team",
    t: [
      ["Armando Bacot", "Caleb Love", "Hubert Davis"],
      ["RJ Davis|R.J. Davis", "Brady Manek", "Leaky Black"],
      ["Puff Johnson", "Dontrez Styles"],
      ["Kerwin Walton", "Justin McKoy"],
      ["D'Marco Dunn|DMarco Dunn"]
    ] },
  { id: "nova22", d: "hard", p: true, conf: ["be"], q: "Name a player or coach from Villanova's 2022 Final Four team",
    t: [
      ["Collin Gillespie", "Jay Wright"],
      ["Justin Moore", "Jermaine Samuels", "Eric Dixon", "Caleb Daniels"],
      ["Brandon Slater", "Jordan Longino"],
      ["Chris Arcidiacono", "Bryan Antoine"],
      ["Trey Patterson"]
    ] },
  { id: "sdsu23", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from San Diego State's 2023 national runner-up team",
    t: [
      ["Lamont Butler", "Brian Dutcher", "Matt Bradley"],
      ["Darrion Trammell", "Jaedon LeDee", "Nathan Mensah", "Keshad Johnson"],
      ["Adam Seiko", "Micah Parrish", "Aguek Arop"],
      ["Elijah Saunders"],
      ["Jay Pal"]
    ] },
  { id: "fau23", d: "hard", p: true, conf: ["mid"], q: "Name a player or coach from Florida Atlantic's 2023 Final Four team",
    t: [
      ["Dusty May", "Johnell Davis"],
      ["Alijah Martin", "Vladislav Goldin", "Michael Forrest"],
      ["Nick Boyd", "Bryan Greenlee", "Giancarlo Rosado"],
      ["Jalen Gaffney"],
      ["Brenen Lorient"]
    ] },
  { id: "miami23", d: "hard", p: true, conf: ["acc"], q: "Name a player or coach from Miami's 2023 Final Four team",
    t: [
      ["Jim Larranaga|Jim Larrañaga", "Isaiah Wong", "Nijel Pack"],
      ["Jordan Miller", "Norchad Omier", "Wooga Poplar"],
      ["Bensley Joseph", "Anthony Walker"],
      ["A.J. Casey|AJ Casey"],
      ["Harlond Beverly"]
    ] },
  { id: "fdu23", d: "hard", p: true, conf: ["mid","b1g"], q: "Name a player or coach from Fairleigh Dickinson's 2023 team that beat No. 1 Purdue",
    t: [
      ["Tobin Anderson"],
      ["Grant Singleton", "Demetre Roberts", "Sean Moore"],
      ["Ansley Almonor", "Joe Munden Jr.|Joe Munden"],
      ["Heru Bligen"],
      ["Cameron Tweedy"]
    ] },
  { id: "ncst24", d: "medium", p: true, conf: ["acc","mid"], q: "Name a player or coach from NC State's 2024 Final Four team (an 11 seed)",
    t: [
      ["DJ Burns|D.J. Burns", "Kevin Keatts", "DJ Horne|D.J. Horne"],
      ["Michael O'Connell", "Mohamed Diarra", "Jayden Taylor"],
      ["Casey Morsell", "Ben Middlebrooks"],
      ["Dennis Parker Jr.|Dennis Parker", "MJ Rice|M.J. Rice"],
      ["Breon Pass"]
    ] },
  { id: "purdue24", d: "medium", p: true, conf: ["b1g"], q: "Name a player or coach from Purdue's 2024 national runner-up team",
    t: [
      ["Zach Edey", "Braden Smith", "Matt Painter"],
      ["Fletcher Loyer", "Lance Jones", "Trey Kaufman-Renn|Kaufman-Renn"],
      ["Mason Gillis", "Camden Heide", "Caleb Furst"],
      ["Myles Colvin", "Ethan Morton"],
      ["Will Berg"]
    ] },
  { id: "bama24", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Alabama's 2024 Final Four team",
    t: [
      ["Mark Sears", "Nate Oats", "Grant Nelson"],
      ["Rylan Griffen", "Aaron Estrada", "Jarin Stevenson"],
      ["Latrell Wrightsell Jr.|Latrell Wrightsell", "Nick Pringle", "Mohamed Wague"],
      ["Davin Cosby", "Sam Walters"],
      ["Mouhamed Dioubate"]
    ] },
  { id: "duke25", d: "medium", p: true, conf: ["acc"], q: "Name a player or coach from Duke's 2025 Final Four team",
    t: [
      ["Cooper Flagg", "Jon Scheyer", "Kon Knueppel"],
      ["Khaman Maluach", "Tyrese Proctor", "Sion James"],
      ["Maliq Brown", "Isaiah Evans", "Mason Gillis"],
      ["Caleb Foster", "Patrick Ngongba II|Patrick Ngongba"],
      ["Darren Harris"]
    ] },
  { id: "hou25", d: "hard", p: true, conf: ["b12"], q: "Name a player or coach from Houston's 2025 national runner-up team",
    t: [
      ["Kelvin Sampson", "LJ Cryer|L.J. Cryer", "J'Wan Roberts|JWan Roberts"],
      ["Emanuel Sharp", "Milos Uzan", "Joseph Tugler"],
      ["Ja'Vier Francis|JaVier Francis"],
      ["Mylik Wilson", "Terrance Arceneaux"],
      ["Mercy Miller"]
    ] },
  { id: "auburn25", d: "hard", p: true, conf: ["sec"], q: "Name a player or coach from Auburn's 2025 Final Four team",
    t: [
      ["Johni Broome", "Bruce Pearl"],
      ["Chad Baker-Mazara|Baker-Mazara", "Denver Jones", "Tahaad Pettiford", "Miles Kelly"],
      ["Dylan Cardwell", "Chaney Johnson"],
      ["Jahki Howard"],
      ["Ja'Heim Hudson|JaHeim Hudson"]
    ] },
  { id: "ukoad", d: "medium", p: true, conf: ["sec"], q: "Name a Kentucky freshman taken in the 1st round of the NBA Draft under Calipari (2010–2024)",
    t: [
      ["Anthony Davis", "John Wall", "Karl-Anthony Towns|Karl Anthony Towns|KAT", "Devin Booker", "De'Aaron Fox|DeAaron Fox"],
      ["Jamal Murray", "Bam Adebayo", "Shai Gilgeous-Alexander|Gilgeous-Alexander|SGA", "Tyrese Maxey", "DeMarcus Cousins", "Julius Randle", "Brandon Knight", "Reed Sheppard"],
      ["Kevin Knox", "Malik Monk", "Michael Kidd-Gilchrist|Kidd-Gilchrist|MKG", "Nerlens Noel", "Tyler Herro", "Trey Lyles", "Rob Dillingham", "Cason Wallace", "Keldon Johnson", "Skal Labissiere", "James Young"],
      ["Eric Bledsoe", "Marquis Teague", "Archie Goodwin", "TyTy Washington"],
      ["Daniel Orton"]
    ] },
  { id: "dukeoad", d: "medium", p: true, conf: ["acc"], q: "Name a Duke freshman taken in the 1st round of the NBA Draft (2011–2025)",
    t: [
      ["Zion Williamson", "Kyrie Irving", "Jayson Tatum", "Paolo Banchero", "Cooper Flagg"],
      ["RJ Barrett|R.J. Barrett", "Brandon Ingram", "Jabari Parker", "Marvin Bagley III|Marvin Bagley", "Wendell Carter Jr.|Wendell Carter", "Jahlil Okafor", "Kon Knueppel"],
      ["Cam Reddish", "Justise Winslow", "Tyus Jones", "Dereck Lively II|Dereck Lively", "Jared McCain", "Khaman Maluach"],
      ["Austin Rivers", "Harry Giles", "Jalen Johnson", "AJ Griffin|A.J. Griffin"],
      ["Dariq Whitehead"]
    ] },
  { id: "no2pick", d: "medium", p: true, q: "Name a college player taken #2 overall in the NBA Draft (2010–2025)",
    t: [
      ["Ja Morant", "Lonzo Ball", "Brandon Ingram", "Chet Holmgren"],
      ["Marvin Bagley III|Marvin Bagley", "Jabari Parker", "Victor Oladipo", "D'Angelo Russell|DAngelo Russell", "Brandon Miller", "Dylan Harper"],
      ["Michael Kidd-Gilchrist|Kidd-Gilchrist|MKG", "James Wiseman"],
      ["Evan Turner"],
      ["Derrick Williams"]
    ] },
  { id: "wooden10s", d: "medium", p: true, q: "Name a Wooden Award winner from the 2010s (2010–2019)",
    t: [
      ["Zion Williamson", "Anthony Davis"],
      ["Jimmer Fredette", "Buddy Hield", "Jalen Brunson"],
      ["Doug McDermott", "Frank Kaminsky", "Trey Burke"],
      ["Frank Mason III|Frank Mason"],
      ["Evan Turner"]
    ] },
  { id: "naismith20s", d: "hard", p: true, q: "Name a Naismith Player of the Year from 2020 to 2025",
    t: [
      ["Cooper Flagg", "Zach Edey"],
      ["Luka Garza"],
      ["Oscar Tshiebwe"],
      [],
      ["Obi Toppin"]
    ] },
  { id: "ff10s", d: "medium", q: "Name a school that reached the men's Final Four from 2010 to 2019",
    t: [
      ["Duke", "Kentucky|UK", "North Carolina|UNC", "Kansas|KU", "Villanova|Nova"],
      ["Michigan State|MSU", "UConn|Connecticut", "Gonzaga|Zags", "Virginia|UVA", "Louisville", "Michigan", "Syracuse", "Wisconsin", "Florida|UF"],
      ["Butler", "Ohio State|OSU", "Oregon", "Oklahoma|OU", "Texas Tech", "Auburn", "Loyola Chicago|Loyola"],
      ["VCU|Virginia Commonwealth", "Wichita State", "South Carolina"],
      ["West Virginia|WVU"]
    ] },
  { id: "titleloss", d: "medium", q: "Name a team that lost the men's national title game from 2010 to 2025",
    t: [
      ["Gonzaga|Zags", "North Carolina|UNC", "Kentucky|UK"],
      ["Butler", "Michigan", "Kansas|KU", "Purdue", "Houston"],
      ["Wisconsin"],
      ["Texas Tech"],
      ["San Diego State|SDSU"]
    ] },
  { id: "statesff", d: "hard", q: "Name a school with 'State' in its name that made the men's Final Four from 2010 to 2025",
    t: [
      ["Michigan State|MSU"],
      ["Ohio State|OSU", "San Diego State|SDSU"],
      ["NC State|North Carolina State"],
      [],
      ["Wichita State"]
    ] },
  { id: "betourney", g: "tourney-be", c: "conf-champs", d: "hard", conf: ["be"], q: "Name a Big East tournament champion from 2010 to 2025",
    t: [
      ["Villanova|Nova", "UConn|Connecticut"],
      ["Louisville", "Marquette", "St. John's|Saint Johns|St Johns"],
      ["Seton Hall", "Providence"],
      ["Georgetown"],
      ["West Virginia|WVU"]
    ] },
  { id: "sectourney", g: "tourney-sec", c: "conf-champs", d: "medium", conf: ["sec"], q: "Name an SEC tournament champion from 2010 to 2025",
    t: [
      ["Kentucky|UK"],
      ["Alabama|Bama", "Auburn", "Florida|UF"],
      ["Tennessee|Vols"],
      ["Vanderbilt|Vandy"],
      ["Ole Miss|Mississippi"]
    ] },
  { id: "acctourney", g: "tourney-acc", c: "conf-champs", d: "medium", conf: ["acc"], q: "Name an ACC tournament champion from 2010 to 2025",
    t: [
      ["Duke"],
      ["Virginia|UVA", "North Carolina|UNC"],
      ["Notre Dame", "Miami", "Florida State|FSU"],
      ["NC State|North Carolina State", "Virginia Tech"],
      ["Georgia Tech"]
    ] },
  { id: "b1gtourney", d: "medium", conf: ["b1g"], q: "Name a Big Ten tournament champion from 2010 to 2025",
    t: [
      ["Michigan State|MSU", "Michigan"],
      ["Ohio State|OSU", "Wisconsin", "Purdue"],
      ["Illinois"],
      [],
      ["Iowa"]
    ] },
  { id: "b12tourney", d: "medium", conf: ["b12"], q: "Name a Big 12 tournament champion from 2010 to 2025",
    t: [
      ["Kansas|KU"],
      ["Iowa State|ISU", "Texas|UT"],
      ["Houston"],
      [],
      ["Missouri|Mizzou"]
    ] },
  { id: "pac12tourney", d: "hard", conf: ["mid"], q: "Name a Pac-12 tournament champion from 2012 to 2024",
    t: [
      ["Arizona", "Oregon"],
      ["UCLA"],
      ["Colorado"],
      [],
      ["Oregon State"]
    ] },
  { id: "ffcoach23", d: "hard", p: true, q: "Name a head coach from the 2023 men's Final Four",
    t: [
      ["Dan Hurley"],
      ["Jim Larranaga|Jim Larrañaga"],
      ["Dusty May"],
      [],
      ["Brian Dutcher"]
    ] },
  { id: "titlegamecoach", d: "medium", p: true, q: "Name a head coach who coached in a men's national title game from 2010 to 2025",
    t: [
      ["Mike Krzyzewski|Coach K", "John Calipari", "Roy Williams", "Jay Wright", "Bill Self", "Dan Hurley"],
      ["Mark Few", "Tony Bennett", "Brad Stevens", "Rick Pitino", "Jim Calhoun", "Scott Drew", "John Beilein", "Matt Painter"],
      ["Bo Ryan", "Kevin Ollie", "Chris Beard", "Hubert Davis", "Kelvin Sampson", "Todd Golden"],
      [],
      ["Brian Dutcher"]
    ] },
  { id: "wcc", d: "medium", g: "conf-wccever", c: "conference", conf: ["mid"], q: "Name a West Coast Conference member in the 2025–26 season",
    t: [
      ["Gonzaga|Zags", "Saint Mary's|St Marys|Saint Marys"],
      ["San Francisco|USF", "Santa Clara", "Pepperdine", "Loyola Marymount|LMU"],
      ["Portland", "San Diego|USD", "Pacific"],
      ["Washington State|Wazzu", "Oregon State"],
      ["Seattle U|Seattle|Seattle University"]
    ] },
  { id: "mwc", d: "hard", g: "conf-mwcever", c: "conference", conf: ["mid"], q: "Name a Mountain West member in the 2025–26 season",
    t: [
      ["San Diego State|SDSU"],
      ["Boise State", "Utah State", "New Mexico", "UNLV", "Nevada"],
      ["Colorado State", "Fresno State", "Wyoming"],
      ["Air Force", "San Jose State"],
      ["Grand Canyon|GCU"]
    ] },
  { id: "a10", d: "hard", g: "conf-a10ever", c: "conference", conf: ["mid"], q: "Name an Atlantic 10 member in the 2025–26 season",
    t: [
      ["Dayton", "VCU|Virginia Commonwealth"],
      ["Saint Louis|SLU", "Saint Joseph's|St Josephs|Saint Josephs", "Loyola Chicago|Loyola", "Davidson"],
      ["George Mason", "Richmond", "Rhode Island|URI", "St. Bonaventure|St Bonaventure|Saint Bonaventure", "Duquesne"],
      ["George Washington|GW", "Fordham"],
      ["La Salle"]
    ] },
  { id: "patriot", d: "hard", ok: true, g: "conf-patriot", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Patriot League in men's basketball",
    t: [
      ["Navy", "Army"],
      ["Bucknell", "Colgate", "Lehigh"],
      ["Boston University|BU", "Holy Cross", "American"],
      ["Lafayette", "Loyola Maryland|Loyola MD"],
      ["Fordham"]
    ] },
  { id: "horizon", d: "hard", conf: ["mid"], q: "Name a Horizon League member in the 2025–26 season",
    t: [
      ["Wright State", "Milwaukee|UW-Milwaukee"],
      ["Oakland", "Northern Kentucky|NKU", "Green Bay|UW-Green Bay", "Cleveland State"],
      ["Youngstown State", "Detroit Mercy|Detroit", "Robert Morris"],
      ["Purdue Fort Wayne|PFW|Fort Wayne"],
      ["IU Indy|IU Indianapolis|IUPUI"]
    ] },
  { id: "eagles", d: "easy", q: "Name a Division I school nicknamed the Eagles",
    t: [
      ["Boston College|BC", "Florida Gulf Coast|FGCU"],
      ["Eastern Washington", "Eastern Michigan", "Georgia Southern", "Winthrop"],
      ["American", "Morehead State"],
      ["North Carolina Central|NC Central|NCCU"],
      ["Coppin State"]
    ] },
  { id: "bears", d: "easy", q: "Name a Division I school nicknamed the Bears",
    t: [
      ["Baylor"],
      ["Missouri State", "Mercer"],
      ["Brown", "Northern Colorado"],
      ["Central Arkansas"],
      ["Morgan State"]
    ] },
  { id: "panthers", d: "easy", q: "Name a Division I school nicknamed the Panthers",
    t: [
      ["Pittsburgh|Pitt"],
      ["Northern Iowa|UNI", "Georgia State"],
      ["Milwaukee|UW-Milwaukee", "High Point"],
      ["FIU|Florida International", "Eastern Illinois|EIU"],
      ["Prairie View A&M|Prairie View"]
    ] },
  { id: "owls", d: "medium", q: "Name a Division I school nicknamed the Owls",
    t: [
      ["Temple"],
      ["Florida Atlantic|FAU"],
      ["Rice"],
      [],
      ["Kennesaw State"]
    ] },
  { id: "pirates", d: "medium", q: "Name a Division I school nicknamed the Pirates",
    t: [
      ["Seton Hall"],
      ["East Carolina|ECU"],
      [],
      [],
      ["Hampton"]
    ] },
  { id: "spartans", d: "easy", q: "Name a Division I school nicknamed the Spartans",
    t: [
      ["Michigan State|MSU"],
      ["San Jose State"],
      ["UNC Greensboro|UNCG"],
      ["Norfolk State"],
      ["USC Upstate"]
    ] },
  { id: "knights", d: "medium", q: "Name a Division I school nicknamed the Knights",
    t: [
      ["UCF|Central Florida"],
      [],
      ["Fairleigh Dickinson|FDU"],
      [],
      ["Bellarmine"]
    ] },
  { id: "hornets", d: "hard", q: "Name a Division I school nicknamed the Hornets",
    t: [
      ["Sacramento State|Sac State"],
      [],
      ["Alabama State"],
      [],
      ["Delaware State"]
    ] },
  { id: "bobcats", d: "medium", q: "Name a Division I school nicknamed the Bobcats",
    t: [
      ["Ohio"],
      ["Montana State", "Texas State"],
      [],
      [],
      ["Quinnipiac"]
    ] },
  { id: "mountaineers", d: "medium", q: "Name a Division I school nicknamed the Mountaineers",
    t: [
      ["West Virginia|WVU"],
      ["Appalachian State|App State"],
      [],
      [],
      ["Mount St. Mary's|Mount St Marys|Mount Saint Marys"]
    ] },
  { id: "lions", d: "hard", q: "Name a Division I school nicknamed the Lions (not Nittany Lions)",
    t: [
      ["Columbia"],
      ["Loyola Marymount|LMU"],
      ["Southeastern Louisiana"],
      ["North Alabama"],
      ["East Texas A&M|Texas A&M-Commerce|Texas A&M Commerce"]
    ] },
  { id: "hawks", d: "hard", q: "Name a Division I school nicknamed the Hawks",
    t: [
      ["Saint Joseph's|St Josephs|Saint Josephs"],
      ["Monmouth"],
      [],
      [],
      ["Maryland Eastern Shore|UMES"]
    ] },
  { id: "kentucky", d: "medium", q: "Name a Division I basketball school in Kentucky",
    t: [
      ["Kentucky|UK", "Louisville"],
      ["Western Kentucky|WKU", "Murray State"],
      ["Eastern Kentucky|EKU", "Northern Kentucky|NKU"],
      ["Morehead State"],
      ["Bellarmine"]
    ] },
  { id: "tennessee", d: "hard", q: "Name a Division I basketball school in Tennessee",
    t: [
      ["Tennessee|Vols", "Memphis", "Vanderbilt|Vandy"],
      ["Belmont", "Middle Tennessee|MTSU", "East Tennessee State|ETSU", "Chattanooga|UTC"],
      ["Austin Peay", "Lipscomb"],
      ["Tennessee Tech", "Tennessee State"],
      ["UT Martin|Tennessee-Martin|Tennessee Martin"]
    ] },
  { id: "florida", d: "medium", q: "Name a Division I basketball school in Florida",
    t: [
      ["Florida|UF", "Florida State|FSU", "Miami"],
      ["UCF|Central Florida", "USF|South Florida", "Florida Atlantic|FAU", "Florida Gulf Coast|FGCU"],
      ["FIU|Florida International", "Stetson", "North Florida|UNF", "Jacksonville"],
      ["Florida A&M|FAMU"],
      ["Bethune-Cookman|Bethune Cookman"]
    ] },
  { id: "pennsylvania", d: "hard", q: "Name a Division I basketball school in Pennsylvania",
    t: [
      ["Villanova|Nova", "Pittsburgh|Pitt", "Penn State|PSU", "Temple"],
      ["Saint Joseph's|St Josephs|Saint Josephs", "La Salle", "Penn|Pennsylvania", "Drexel", "Duquesne"],
      ["Bucknell", "Lehigh", "Robert Morris"],
      ["Lafayette", "Saint Francis|St Francis|Saint Francis PA"],
      ["Mercyhurst"]
    ] },
  { id: "virginia", d: "hard", q: "Name a Division I basketball school in Virginia",
    t: [
      ["Virginia|UVA", "Virginia Tech"],
      ["VCU|Virginia Commonwealth", "George Mason", "Old Dominion|ODU", "Richmond", "James Madison|JMU"],
      ["William & Mary|William and Mary", "Liberty", "Hampton", "Norfolk State"],
      ["Radford", "Longwood"],
      ["VMI|Virginia Military Institute"]
    ] },
  { id: "illinois", d: "hard", q: "Name a Division I basketball school in Illinois",
    t: [
      ["Illinois", "Northwestern", "Loyola Chicago|Loyola", "DePaul"],
      ["Bradley", "Illinois State", "Southern Illinois|SIU", "UIC|Illinois-Chicago|Illinois Chicago"],
      ["Northern Illinois|NIU", "Western Illinois", "Eastern Illinois"],
      ["SIU Edwardsville|SIUE"],
      ["Chicago State"]
    ] },
  { id: "michigan", d: "medium", q: "Name a Division I basketball school in Michigan",
    t: [
      ["Michigan", "Michigan State|MSU"],
      ["Oakland"],
      ["Western Michigan|WMU", "Central Michigan|CMU", "Eastern Michigan|EMU"],
      [],
      ["Detroit Mercy|Detroit"]
    ] },
  { id: "louisiana", d: "hard", q: "Name a Division I basketball school in Louisiana",
    t: [
      ["LSU"],
      ["Tulane"],
      ["Louisiana|Louisiana-Lafayette|UL Lafayette|Ragin Cajuns", "Louisiana Tech", "McNeese|McNeese State", "Louisiana-Monroe|ULM|Louisiana Monroe"],
      ["Northwestern State", "Southeastern Louisiana", "Grambling|Grambling State", "Southern|Southern University", "New Orleans|UNO"],
      ["Nicholls|Nicholls State"]
    ] },
  { id: "dc", d: "medium", q: "Name a Division I basketball school in Washington, D.C.",
    t: [
      ["Georgetown"],
      ["George Washington|GW"],
      [],
      ["Howard"],
      ["American"]
    ] },
  { id: "newjersey", d: "hard", q: "Name a Division I basketball school in New Jersey",
    t: [
      ["Seton Hall", "Princeton", "Rutgers"],
      ["Saint Peter's|St Peters|Saint Peters"],
      ["Fairleigh Dickinson|FDU", "Monmouth", "Rider"],
      [],
      ["NJIT|New Jersey Institute of Technology"]
    ] },
  { id: "utah", d: "medium", q: "Name a Division I basketball school in Utah",
    t: [
      ["Utah", "BYU|Brigham Young"],
      ["Utah State", "Weber State"],
      ["Southern Utah"],
      ["Utah Valley"],
      ["Utah Tech|Dixie State"]
    ] },
  { id: "missouri", d: "medium", q: "Name a Division I basketball school in Missouri",
    t: [
      ["Missouri|Mizzou"],
      ["Saint Louis|SLU", "Missouri State"],
      ["Southeast Missouri|SEMO|Southeast Missouri State"],
      ["Kansas City|UMKC"],
      ["Lindenwood"]
    ] },
  { id: "alabama", d: "hard", q: "Name a Division I basketball school in Alabama",
    t: [
      ["Alabama|Bama", "Auburn"],
      ["UAB|Alabama-Birmingham", "South Alabama"],
      ["Samford", "Troy", "Jacksonville State"],
      ["North Alabama", "Alabama State"],
      ["Alabama A&M"]
    ] },
  { id: "southcarolina", d: "hard", q: "Name a Division I basketball school in South Carolina",
    t: [
      ["South Carolina", "Clemson"],
      ["Furman", "Wofford", "College of Charleston|Charleston"],
      ["Winthrop", "The Citadel|Citadel", "Coastal Carolina"],
      ["Presbyterian", "USC Upstate", "Charleston Southern"],
      ["South Carolina State|SC State"]
    ] },
  { id: "massachusetts", d: "hard", q: "Name a Division I basketball school in Massachusetts",
    t: [
      ["UMass|Massachusetts", "Boston College|BC", "Harvard"],
      ["Holy Cross", "Northeastern"],
      ["Boston University|BU"],
      ["Merrimack", "UMass Lowell"],
      ["Stonehill"]
    ] },
  { id: "connecticut", d: "medium", q: "Name a Division I basketball school in Connecticut",
    t: [
      ["UConn|Connecticut", "Yale"],
      ["Quinnipiac", "Fairfield"],
      ["Sacred Heart"],
      [],
      ["Central Connecticut|CCSU|Central Connecticut State"]
    ] },
  { id: "wisconsin", d: "medium", q: "Name a Division I basketball school in Wisconsin",
    t: [
      ["Wisconsin", "Marquette"],
      [],
      ["Milwaukee|UW-Milwaukee"],
      [],
      ["Green Bay|UW-Green Bay"]
    ] },
  { id: "colorado", d: "medium", q: "Name a Division I basketball school in Colorado",
    t: [
      ["Colorado"],
      ["Colorado State"],
      ["Air Force"],
      ["Denver"],
      ["Northern Colorado|UNC"]
    ] },
  { id: "arizona", d: "medium", q: "Name a Division I basketball school in Arizona",
    t: [
      ["Arizona"],
      ["Arizona State|ASU"],
      ["Grand Canyon|GCU"],
      [],
      ["Northern Arizona|NAU"]
    ] },
  { id: "maryland", d: "hard", q: "Name a Division I basketball school in Maryland",
    t: [
      ["Maryland"],
      ["UMBC", "Towson", "Navy"],
      ["Loyola Maryland|Loyola MD", "Mount St. Mary's|Mount St Marys|Mount Saint Marys"],
      ["Morgan State", "Coppin State"],
      ["Maryland Eastern Shore|UMES"]
    ] },
  { id: "sampson", d: "medium", q: "Name a college Kelvin Sampson has been head coach at",
    t: [
      ["Houston"],
      ["Oklahoma|OU", "Indiana|IU"],
      ["Washington State|Wazzu"],
      [],
      ["Montana Tech"]
    ] },
  { id: "larranaga", d: "hard", q: "Name a college Jim Larrañaga was head coach at",
    t: [
      ["Miami"],
      ["George Mason"],
      ["Bowling Green"],
      [],
      ["American International|AIC"]
    ] },
  { id: "barnes", d: "medium", q: "Name a college Rick Barnes has been head coach at",
    t: [
      ["Texas|UT", "Tennessee|Vols"],
      ["Clemson"],
      ["Providence"],
      [],
      ["George Mason"]
    ] },
  { id: "kruger", d: "hard", q: "Name a college Lon Kruger was head coach at",
    t: [
      ["Oklahoma|OU", "UNLV"],
      ["Kansas State|K-State", "Florida|UF", "Illinois"],
      [],
      [],
      ["Texas-Pan American|UTPA|Pan American"]
    ] },
  { id: "tubby", d: "medium", q: "Name a college Tubby Smith was head coach at",
    t: [
      ["Kentucky|UK"],
      ["Minnesota", "Georgia|UGA", "Tulsa"],
      ["Texas Tech", "Memphis"],
      [],
      ["High Point"]
    ] },
  { id: "alford", d: "medium", q: "Name a college Steve Alford has been head coach at",
    t: [
      ["UCLA", "Iowa"],
      ["New Mexico", "Nevada"],
      ["Missouri State|Southwest Missouri State"],
      [],
      ["Manchester"]
    ] },
  { id: "beard", d: "hard", q: "Name a college Chris Beard has been head coach at",
    t: [
      ["Texas Tech", "Texas|UT"],
      ["Ole Miss|Mississippi"],
      ["Little Rock|Arkansas-Little Rock|UALR"],
      ["Angelo State"],
      ["McMurry"]
    ] },
  { id: "weber", d: "medium", q: "Name a college Bruce Weber was head coach at",
    t: [
      ["Illinois", "Kansas State|K-State"],
      [],
      [],
      [],
      ["Southern Illinois|SIU"]
    ] },
  { id: "lefty", d: "hard", q: "Name a college Lefty Driesell was head coach at",
    t: [
      ["Maryland"],
      ["Davidson"],
      ["James Madison|JMU"],
      [],
      ["Georgia State"]
    ] },
  { id: "lute", d: "medium", q: "Name a college Lute Olson was head coach at",
    t: [
      ["Arizona"],
      ["Iowa"],
      [],
      [],
      ["Long Beach State"]
    ] },
  { id: "fmartin", d: "medium", q: "Name a college Frank Martin has been head coach at",
    t: [
      ["South Carolina"],
      ["Kansas State|K-State"],
      [],
      [],
      ["UMass|Massachusetts"]
    ] },
  { id: "holtmann", d: "hard", q: "Name a college Chris Holtmann has been head coach at",
    t: [
      ["Ohio State|OSU"],
      ["Butler", "DePaul"],
      [],
      [],
      ["Gardner-Webb|Gardner Webb"]
    ] },
  { id: "moser", d: "hard", q: "Name a college Porter Moser has been head coach at",
    t: [
      ["Loyola Chicago|Loyola"],
      ["Oklahoma|OU"],
      ["Illinois State"],
      [],
      ["Little Rock|Arkansas-Little Rock|UALR"]
    ] },
  { id: "ukallstar", d: "easy", p: true, conf: ["sec"], q: "Name a Kentucky player (2010 or later) who became an NBA All-Star",
    t: [
      ["Anthony Davis", "Devin Booker", "Karl-Anthony Towns|Karl Anthony Towns|KAT", "Shai Gilgeous-Alexander|Gilgeous-Alexander|SGA"],
      ["De'Aaron Fox|DeAaron Fox", "Bam Adebayo|Edrice Adebayo", "John Wall", "Tyrese Maxey"],
      ["DeMarcus Cousins", "Julius Randle"],
      [],
      ["Tyler Herro"]
    ] },
  { id: "uncnba", d: "easy", p: true, conf: ["acc"], q: "Name a North Carolina player (2010 or later) who reached the NBA",
    t: [
      ["Harrison Barnes", "Coby White", "Cam Johnson"],
      ["Cole Anthony", "Justin Jackson", "Tyler Zeller", "John Henson"],
      ["Kendall Marshall", "Reggie Bullock", "Nassir Little", "Day'Ron Sharpe|DayRon Sharpe", "Theo Pinson"],
      ["James Michael McAdoo"],
      ["Brice Johnson"]
    ] },
  { id: "kunba", d: "easy", p: true, conf: ["b12"], q: "Name a Kansas player (2010 or later) who reached the NBA",
    t: [
      ["Joel Embiid", "Andrew Wiggins"],
      ["Kelly Oubre Jr.|Kelly Oubre", "Christian Braun", "Marcus Morris", "Markieff Morris", "Devonte' Graham|Devonte Graham", "Ochai Agbaji"],
      ["Ben McLemore", "Thomas Robinson", "Josh Jackson", "Gradey Dick", "Svi Mykhailiuk|Sviatoslav Mykhailiuk", "Jalen Wilson"],
      ["Frank Mason III|Frank Mason", "Cheick Diallo", "Wayne Selden", "Udoka Azubuike"],
      ["Kevin McCullar Jr.|Kevin McCullar"]
    ] },
  { id: "duke2yr", d: "medium", p: true, conf: ["acc"], q: "Name a Duke player (2010 or later) who stayed 2+ seasons and reached the NBA",
    t: [
      ["Grayson Allen", "Luke Kennard", "Mason Plumlee"],
      ["Seth Curry", "Tre Jones", "Mark Williams", "Kyle Filipowski"],
      ["Quinn Cook", "Miles Plumlee", "Wendell Moore Jr.|Wendell Moore"],
      ["Ryan Kelly"],
      ["Marques Bolden"]
    ] },
  { id: "novanba", d: "easy", p: true, conf: ["be"], q: "Name a Villanova player (2010 or later) who reached the NBA",
    t: [
      ["Jalen Brunson", "Mikal Bridges"],
      ["Josh Hart", "Donte DiVincenzo", "Saddiq Bey"],
      ["Eric Paschall", "Omari Spellman", "Collin Gillespie"],
      [],
      ["Ryan Arcidiacono"]
    ] },
  { id: "msunba", d: "easy", p: true, conf: ["b1g"], q: "Name a Michigan State player (2010 or later) who reached the NBA",
    t: [
      ["Draymond Green", "Jaren Jackson Jr.|Jaren Jackson"],
      ["Miles Bridges", "Gary Harris", "Xavier Tillman", "Max Christie"],
      ["Bryn Forbes", "Denzel Valentine", "Adreian Payne", "Deyonta Davis"],
      ["Cassius Winston"],
      ["Matt Costello"]
    ] },
  { id: "zonanba", d: "easy", p: true, conf: ["b12"], q: "Name a Arizona player (2010 or later) who reached the NBA",
    t: [
      ["Deandre Ayton", "Aaron Gordon", "Lauri Markkanen"],
      ["Bennedict Mathurin", "T.J. McConnell|TJ McConnell", "Derrick Williams", "Stanley Johnson"],
      ["Rondae Hollis-Jefferson|Hollis-Jefferson", "Josh Green", "Zeke Nnaji", "Allonzo Trier", "Solomon Hill"],
      ["Christian Koloko", "Dalen Terry", "Nick Johnson"],
      ["Kadeem Allen"]
    ] },
  { id: "uconnnba", d: "easy", p: true, conf: ["be"], q: "Name a UConn player (2010 or later) who reached the NBA",
    t: [
      ["Kemba Walker", "Andre Drummond", "Stephon Castle", "Donovan Clingan"],
      ["Shabazz Napier", "Jeremy Lamb", "Jordan Hawkins", "James Bouknight"],
      ["Andre Jackson Jr.|Andre Jackson", "Cam Spencer", "Tristen Newton"],
      ["Adama Sanogo"],
      ["Daniel Hamilton"]
    ] },
  { id: "baylornba", d: "medium", p: true, conf: ["b12"], q: "Name a Baylor player (2010 or later) who reached the NBA",
    t: [
      ["Davion Mitchell", "Jared Butler", "Keyonte George", "VJ Edgecombe|V.J. Edgecombe"],
      ["Jeremy Sochan", "Taurean Prince"],
      ["Perry Jones III|Perry Jones", "Ja'Kobe Walter|JaKobe Walter", "Kendall Brown"],
      ["Quincy Miller"],
      ["Johnathan Motley"]
    ] },
  { id: "texasnba", d: "easy", p: true, conf: ["sec"], q: "Name a Texas player (2010 or later) who reached the NBA",
    t: [
      ["Myles Turner", "Jarrett Allen", "Tristan Thompson"],
      ["Mo Bamba", "Avery Bradley", "Jaxson Hayes", "Cory Joseph"],
      ["Tre Johnson", "Jordan Hamilton"],
      ["Isaiah Taylor"],
      ["Dexter Pittman"]
    ] },
  { id: "iunba", d: "easy", p: true, conf: ["b1g"], q: "Name a Indiana player (2010 or later) who reached the NBA",
    t: [
      ["Victor Oladipo", "OG Anunoby|O.G. Anunoby", "Cody Zeller"],
      ["Trayce Jackson-Davis|Jackson-Davis", "Romeo Langford", "Thomas Bryant", "Noah Vonleh", "Yogi Ferrell"],
      ["Jalen Hood-Schifino|Hood-Schifino", "Kel'el Ware|Kelel Ware"],
      ["Troy Williams"],
      ["Juwan Morgan"]
    ] },
  { id: "purduenba", d: "easy", p: true, conf: ["b1g"], q: "Name a Purdue player (2010 or later) who reached the NBA",
    t: [
      ["Zach Edey", "Jaden Ivey"],
      ["Carsen Edwards", "Caleb Swanigan"],
      ["E'Twaun Moore|ETwaun Moore", "Robbie Hummel"],
      ["A.J. Hammons|AJ Hammons"],
      ["JaJuan Johnson"]
    ] },
  { id: "ufnba", d: "easy", p: true, conf: ["sec"], q: "Name a Florida player (2010 or later) who reached the NBA",
    t: [
      ["Bradley Beal"],
      ["Chandler Parsons", "Dorian Finney-Smith|Finney-Smith", "Walter Clayton Jr.|Walter Clayton", "Andrew Nembhard", "Tre Mann"],
      ["Will Richard", "Alijah Martin", "Keyontae Johnson"],
      ["Colin Castleton"],
      ["Erik Murphy"]
    ] },
  { id: "lounba", d: "easy", p: true, conf: ["acc"], q: "Name a Louisville player (2010 or later) who reached the NBA",
    t: [
      ["Donovan Mitchell"],
      ["Terry Rozier", "Montrezl Harrell"],
      ["Gorgui Dieng", "Jordan Nwora", "Damion Lee"],
      ["Peyton Siva", "Russ Smith"],
      ["Ray Spalding"]
    ] },
  { id: "cusenba", d: "easy", p: true, conf: ["acc"], q: "Name a Syracuse player (2010 or later) who reached the NBA",
    t: [
      ["Dion Waiters", "Michael Carter-Williams|Carter-Williams|MCW", "Jerami Grant"],
      ["Wesley Johnson", "Tyler Ennis", "Oshae Brissett"],
      ["Malachi Richardson", "Tyler Lydon", "Elijah Hughes", "Buddy Boeheim", "Chris McCullough"],
      ["Fab Melo", "Kris Joseph"],
      ["Rakeem Christmas"]
    ] },
  { id: "osunba", d: "easy", p: true, conf: ["b1g"], q: "Name a Ohio State player (2010 or later) who reached the NBA",
    t: [
      ["D'Angelo Russell|DAngelo Russell", "Evan Turner", "Jared Sullinger"],
      ["Keita Bates-Diop|Bates-Diop", "E.J. Liddell|EJ Liddell", "Malaki Branham", "Jae'Sean Tate|JaeSean Tate"],
      ["Brice Sensabaugh", "Deshaun Thomas"],
      [],
      ["Duane Washington Jr.|Duane Washington"]
    ] },
  { id: "michnba", d: "easy", p: true, conf: ["b1g"], q: "Name a Michigan player (2010 or later) who reached the NBA",
    t: [
      ["Franz Wagner", "Jordan Poole", "Caris LeVert", "Tim Hardaway Jr.|Tim Hardaway"],
      ["Trey Burke", "Duncan Robinson", "Nik Stauskas", "Moritz Wagner", "Glenn Robinson III|Glenn Robinson"],
      ["Isaiah Livers", "Mitch McGary", "D.J. Wilson|DJ Wilson", "Caleb Houstan", "Moussa Diabate", "Jett Howard", "Kobe Bufkin"],
      ["Ignas Brazdeikis", "Darius Morris"],
      ["Zavier Simpson"]
    ] },
  { id: "wiscnba", d: "medium", p: true, conf: ["b1g"], q: "Name a Wisconsin player (2010 or later) who reached the NBA",
    t: [
      ["Frank Kaminsky"],
      ["Sam Dekker", "Johnny Davis", "Jon Leuer"],
      ["Nigel Hayes", "John Tonje"],
      ["Bronson Koenig"],
      ["Micah Potter"]
    ] },
  { id: "tennnba", d: "easy", p: true, conf: ["sec"], q: "Name a Tennessee player (2010 or later) who reached the NBA",
    t: [
      ["Tobias Harris", "Josh Richardson", "Dalton Knecht"],
      ["Grant Williams", "Jaden Springer", "Keon Johnson", "Kennedy Chandler"],
      ["Admiral Schofield", "Jarnell Stokes", "Julian Phillips"],
      ["Jordan Bone", "Yves Pons"],
      ["Scotty Hopson"]
    ] },
  { id: "aubnba", d: "easy", p: true, conf: ["sec"], q: "Name a Auburn player (2010 or later) who reached the NBA",
    t: [
      ["Jabari Smith Jr.|Jabari Smith", "Walker Kessler"],
      ["Isaac Okoro", "Chuma Okeke", "Sharife Cooper"],
      ["Johni Broome"],
      [],
      ["Jared Harper"]
    ] },
  { id: "bamanba", d: "easy", p: true, conf: ["sec"], q: "Name a Alabama player (2010 or later) who reached the NBA",
    t: [
      ["Brandon Miller", "Collin Sexton"],
      ["Herb Jones|Herbert Jones", "Kira Lewis Jr.|Kira Lewis", "Keon Ellis"],
      ["Joshua Primo", "Noah Clowney", "JD Davison|J.D. Davison"],
      [],
      ["Donta Hall"]
    ] },
  { id: "arknba", d: "easy", p: true, conf: ["sec"], q: "Name a Arkansas player (2010 or later) who reached the NBA",
    t: [
      ["Bobby Portis", "Daniel Gafford", "Anthony Black"],
      ["Moses Moody", "Isaiah Joe", "Jaylin Williams", "Nick Smith Jr.|Nick Smith"],
      ["Jordan Walsh", "Ricky Council IV|Ricky Council", "Adou Thiero"],
      [],
      ["Mason Jones"]
    ] },
  { id: "lsunba", d: "easy", p: true, conf: ["sec"], q: "Name a LSU player (2010 or later) who reached the NBA",
    t: [
      ["Ben Simmons", "Naz Reid", "Cam Thomas"],
      ["Tari Eason", "Trendon Watford", "Jarell Martin"],
      ["Skylar Mays", "Tremont Waters", "Johnny O'Bryant|Johnny OBryant"],
      ["Darius Days", "Antonio Blakeney"],
      ["Tim Quarterman"]
    ] },
  { id: "oregonnba", d: "medium", p: true, conf: ["b1g"], q: "Name a Oregon player (2010 or later) who reached the NBA",
    t: [
      ["Payton Pritchard", "Dillon Brooks"],
      ["Chris Boucher", "Bol Bol", "Troy Brown Jr.|Troy Brown", "Jordan Bell"],
      ["Tyler Dorsey", "Louis King", "Kel'el Ware|Kelel Ware"],
      [],
      ["Joseph Young"]
    ] },
  { id: "uclanba", d: "easy", p: true, conf: ["b1g"], q: "Name a UCLA player (2010 or later) who reached the NBA",
    t: [
      ["Zach LaVine", "Lonzo Ball", "Jaime Jaquez Jr.|Jaime Jaquez"],
      ["Kyle Anderson", "Norman Powell", "Kevon Looney", "Aaron Holiday", "Peyton Watson"],
      ["Shabazz Muhammad", "TJ Leaf|T.J. Leaf", "Moses Brown", "Jaylen Clark", "Adem Bona", "Johnny Juzang", "Amari Bailey"],
      ["Jordan Adams", "Ike Anigbogu", "Travis Wear", "Thomas Welsh"],
      ["Malcolm Lee"]
    ] },
  { id: "uscnba", d: "easy", p: true, conf: ["b1g"], q: "Name a USC player (2010 or later) who reached the NBA",
    t: [
      ["Evan Mobley", "Nikola Vucevic|Nikola Vučević", "Bronny James"],
      ["Onyeka Okongwu", "De'Anthony Melton|DeAnthony Melton", "Kevin Porter Jr.|Kevin Porter"],
      ["Isaiah Mobley", "Isaiah Collier"],
      ["Chimezie Metu"],
      ["Jordan McLaughlin"]
    ] },
  { id: "uwnba", d: "medium", p: true, conf: ["b1g"], q: "Name a Washington player (2010 or later) who reached the NBA",
    t: [
      ["Dejounte Murray", "Isaiah Thomas", "Markelle Fultz"],
      ["Jaden McDaniels", "Matisse Thybulle", "Terrence Ross"],
      ["Marquese Chriss", "Tony Wroten", "Quincy Pondexter"],
      [],
      ["C.J. Wilcox|CJ Wilcox"]
    ] },
  { id: "memnba", d: "medium", p: true, conf: ["mid"], q: "Name a Memphis player (2010 or later) who reached the NBA",
    t: [
      ["Jalen Duren", "James Wiseman"],
      ["Precious Achiuwa", "Will Barton"],
      ["Emoni Bates", "Tarik Black"],
      ["Elliot Williams", "Dedric Lawson"],
      ["Lester Quinones"]
    ] },
  { id: "uvanba", d: "easy", p: true, conf: ["acc"], q: "Name a Virginia player (2010 or later) who reached the NBA",
    t: [
      ["Malcolm Brogdon", "De'Andre Hunter|DeAndre Hunter", "Joe Harris"],
      ["Ty Jerome", "Trey Murphy III|Trey Murphy", "Kyle Guy", "Sam Hauser"],
      ["Justin Anderson", "Mike Scott", "Jay Huff", "Ryan Dunn"],
      ["Mamadi Diakite", "London Perrantes", "Reece Beekman"],
      ["Devon Hall"]
    ] },
  { id: "mdnba", d: "medium", p: true, conf: ["b1g"], q: "Name a Maryland player (2010 or later) who reached the NBA",
    t: [
      ["Kevin Huerter", "Alex Len"],
      ["Jalen Smith", "Bruno Fernando", "Aaron Wiggins", "Derik Queen"],
      ["Jake Layman", "Diamond Stone", "Greivis Vasquez"],
      ["Jordan Williams"],
      ["Robert Carter"]
    ] },
  { id: "isunba", d: "medium", p: true, conf: ["b12"], q: "Name a Iowa State player (2010 or later) who reached the NBA",
    t: [
      ["Tyrese Haliburton", "Talen Horton-Tucker|Horton-Tucker"],
      ["Monte Morris", "Georges Niang"],
      ["Abdel Nader", "Matt Thomas", "Royce White"],
      ["Naz Mitrou-Long", "Lindell Wigginton"],
      ["Craig Brackins"]
    ] },
  { id: "ttunba", d: "medium", p: true, conf: ["b12"], q: "Name a Texas Tech player (2010 or later) who reached the NBA",
    t: [
      ["Jarrett Culver"],
      ["Zhaire Smith", "Mac McClung"],
      ["Jahmi'us Ramsey|Jahmius Ramsey", "Terrence Shannon Jr.|Terrence Shannon"],
      [],
      ["Kevin McCullar Jr.|Kevin McCullar"]
    ] },
  { id: "uhnba", d: "medium", p: true, conf: ["b12"], q: "Name a Houston player (2010 or later) who reached the NBA",
    t: [
      ["Jarace Walker", "Quentin Grimes", "Marcus Sasser"],
      ["Jamal Shead"],
      ["Danuel House"],
      ["Armoni Brooks"],
      ["Nate Hinton"]
    ] },
  { id: "creightonnba", d: "medium", p: true, conf: ["be"], q: "Name a Creighton player (2010 or later) who reached the NBA",
    t: [
      ["Doug McDermott"],
      ["Baylor Scheierman", "Justin Patton", "Khyri Thomas"],
      ["Ryan Kalkbrenner"],
      [],
      ["Ty-Shon Alexander|TyShon Alexander"]
    ] },
  { id: "marqnba", d: "medium", p: true, conf: ["be"], q: "Name a Marquette player (2010 or later) who reached the NBA",
    t: [
      ["Jimmy Butler", "Jae Crowder"],
      ["Tyler Kolek", "Olivier-Maxence Prosper|Prosper", "Henry Ellenson"],
      ["Sam Hauser", "Markus Howard", "Kam Jones"],
      ["Vander Blue", "Darius Johnson-Odom"],
      ["Justin Lewis"]
    ] },
  { id: "gtownnba", d: "medium", p: true, conf: ["be"], q: "Name a Georgetown player (2010 or later) who reached the NBA",
    t: [
      ["Otto Porter Jr.|Otto Porter", "Greg Monroe"],
      ["Omer Yurtseven", "Mac McClung"],
      ["Henry Sims"],
      ["Marcus Derrickson"],
      ["Chris Wright"]
    ] },
  { id: "ndnba", d: "medium", p: true, conf: ["acc"], q: "Name a Notre Dame player (2010 or later) who reached the NBA",
    t: [
      ["Pat Connaughton", "Jerian Grant"],
      ["Blake Wesley", "Demetrius Jackson"],
      ["Bonzie Colson"],
      [],
      ["Luke Harangody"]
    ] },
  { id: "ncstnba", d: "medium", p: true, conf: ["acc"], q: "Name a NC State player (2010 or later) who reached the NBA",
    t: [
      ["Dennis Smith Jr.|Dennis Smith", "T.J. Warren|TJ Warren"],
      ["Omer Yurtseven"],
      ["Lorenzo Brown", "Terquavion Smith"],
      [],
      ["Cat Barber|Anthony Barber"]
    ] },
  { id: "wakenba", d: "medium", p: true, conf: ["acc"], q: "Name a Wake Forest player (2010 or later) who reached the NBA",
    t: [
      ["John Collins"],
      ["Al-Farouq Aminu|Aminu", "Jake LaRavia", "Ish Smith"],
      ["Olivier Sarr"],
      [],
      ["Alondes Williams"]
    ] },
  { id: "okstnba", d: "medium", p: true, conf: ["b12"], q: "Name a Oklahoma State player (2010 or later) who reached the NBA",
    t: [
      ["Cade Cunningham", "Marcus Smart"],
      ["Lindy Waters III|Lindy Waters"],
      ["Jawun Evans", "Markel Brown"],
      [],
      ["James Anderson"]
    ] },
  { id: "ounba", d: "easy", p: true, conf: ["sec"], q: "Name a Oklahoma player (2010 or later) who reached the NBA",
    t: [
      ["Trae Young", "Buddy Hield", "Austin Reaves"],
      ["Jeremiah Fears"],
      [],
      ["Willie Warren"],
      ["Tiny Gallon"]
    ] },
  { id: "illininba", d: "medium", p: true, conf: ["b1g"], q: "Name a Illinois player (2010 or later) who reached the NBA",
    t: [
      ["Ayo Dosunmu"],
      ["Terrence Shannon Jr.|Terrence Shannon", "Meyers Leonard"],
      ["Kasparas Jakucionis|Jakucionis", "Will Riley"],
      [],
      ["Brandon Paul"]
    ] },
  { id: "iowanba", d: "medium", p: true, conf: ["b1g"], q: "Name a Iowa player (2010 or later) who reached the NBA",
    t: [
      ["Keegan Murray"],
      ["Kris Murray", "Luka Garza"],
      ["Joe Wieskamp", "Devyn Marble"],
      ["Tyler Cook"],
      ["Jarrod Uthoff"]
    ] },
  { id: "fsunba", d: "easy", p: true, conf: ["acc"], q: "Name a Florida State player (2010 or later) who reached the NBA",
    t: [
      ["Scottie Barnes", "Jonathan Isaac", "Devin Vassell"],
      ["Malik Beasley", "Terance Mann", "Patrick Williams", "Dwayne Bacon"],
      ["Mfiondu Kabengele", "Chris Singleton", "Trent Forrest"],
      ["Bernard James", "Okaro White"],
      ["RaiQuan Gray"]
    ] },
  { id: "miaminba", d: "medium", p: true, conf: ["acc"], q: "Name a Miami player (2010 or later) who reached the NBA",
    t: [
      ["Bruce Brown", "Lonnie Walker IV|Lonnie Walker"],
      ["Shane Larkin", "Kyshawn George"],
      ["Davon Reed", "Jordan Miller", "Dewan Hernandez"],
      ["Isaiah Wong"],
      ["Sheldon McClellan"]
    ] },
  { id: "pittnba", d: "medium", p: true, conf: ["acc"], q: "Name a Pitt player (2010 or later) who reached the NBA",
    t: [
      ["Steven Adams"],
      ["Bub Carrington|Carlton Carrington"],
      ["Brad Wanamaker", "Justin Champagnie"],
      [],
      ["Lamar Patterson"]
    ] },
  { id: "stanfordnba", d: "medium", p: true, conf: ["acc"], q: "Name a Stanford player (2010 or later) who reached the NBA",
    t: [
      ["Ziaire Williams", "Dwight Powell"],
      ["Landry Fields", "KZ Okpala|K.Z. Okpala", "Josh Huestis"],
      ["Tyrell Terry", "Maxime Raynaud", "Anthony Brown"],
      ["Chasson Randle"],
      ["Spencer Jones"]
    ] },
  { id: "colonba", d: "medium", p: true, conf: ["b12"], q: "Name a Colorado player (2010 or later) who reached the NBA",
    t: [
      ["Derrick White", "Spencer Dinwiddie"],
      ["Alec Burks", "Andre Roberson", "Tristan da Silva|Tristan Da Silva"],
      ["Jabari Walker", "Cody Williams"],
      [],
      ["McKinley Wright IV|McKinley Wright"]
    ] },
  { id: "xaviernba", d: "medium", p: true, conf: ["be"], q: "Name a Xavier player (2010 or later) who reached the NBA",
    t: [
      ["Naji Marshall"],
      ["Edmond Sumner", "Colby Jones", "Jordan Crawford"],
      ["Trevon Bluiett"],
      ["J.P. Macura|JP Macura"],
      ["Semaj Christon"]
    ] },
  { id: "sjunba", d: "medium", p: true, conf: ["be"], q: "Name a St. John's player (2010 or later) who reached the NBA",
    t: [
      ["Mo Harkless|Maurice Harkless"],
      ["Julian Champagnie", "JaKarr Sampson"],
      ["Shamorie Ponds"],
      [],
      ["Daniss Jenkins"]
    ] },
  { id: "cincynba", d: "medium", p: true, conf: ["b12"], q: "Name a Cincinnati player (2010 or later) who reached the NBA",
    t: [
      ["Lance Stephenson"],
      ["Jacob Evans", "Gary Clark"],
      [],
      [],
      ["Sean Kilpatrick"]
    ] },
  { id: "top5", d: "medium", p: true, q: "Name a college player picked top 5 in the NBA Draft from 2020 to 2025",
    t: [
      ["Cooper Flagg", "Paolo Banchero", "Anthony Edwards", "Cade Cunningham", "Chet Holmgren"],
      ["Evan Mobley", "Scottie Barnes", "Jalen Suggs", "Jaden Ivey", "Brandon Miller", "Dylan Harper", "Ace Bailey"],
      ["Jabari Smith Jr.|Jabari Smith", "Keegan Murray", "Reed Sheppard", "Stephon Castle", "VJ Edgecombe|V.J. Edgecombe", "Kon Knueppel", "James Wiseman"],
      ["Patrick Williams"],
      ["Isaac Okoro"]
    ] },
  { id: "dukeffc", d: "easy", p: true, g: "coaches-dukehc", c: "coach-history", conf: ["acc"], q: "Name a head coach who took Duke to a Final Four",
    t: [
      ["Mike Krzyzewski|Coach K"],
      ["Jon Scheyer"],
      ["Vic Bubas"],
      [],
      ["Bill Foster"]
    ] },
  { id: "uncffc", d: "easy", p: true, g: "coaches-unchc", c: "coach-history", conf: ["acc"], q: "Name a head coach who took North Carolina to a Final Four",
    t: [
      ["Roy Williams", "Dean Smith"],
      ["Hubert Davis"],
      ["Bill Guthridge"],
      [],
      ["Frank McGuire"]
    ] },
  { id: "iucoach", d: "easy", p: true, g: "coaches-iuhc", c: "coach-history", conf: ["b1g"], q: "Name an Indiana head coach since 2000 (interims count)",
    t: [
      ["Tom Crean", "Mike Woodson"],
      ["Archie Miller", "Kelvin Sampson", "Bob Knight"],
      ["Mike Davis", "Darian DeVries"],
      [],
      ["Dan Dakich"]
    ] },
  { id: "ukcoach", d: "easy", p: true, g: "coaches-ukhc", c: "coach-history", conf: ["sec"], q: "Name a Kentucky head coach since 2000",
    t: [
      ["John Calipari", "Mark Pope"],
      ["Tubby Smith"],
      [],
      [],
      ["Billy Gillispie"]
    ] },
  { id: "loucoach", d: "medium", p: true, g: "coaches-louhc", c: "coach-history", conf: ["acc"], q: "Name a Louisville head coach since 2000 (interims count)",
    t: [
      ["Rick Pitino"],
      ["Chris Mack", "Kenny Payne", "Pat Kelsey"],
      ["Denny Crum"],
      [],
      ["David Padgett"]
    ] },
  { id: "michcoach", d: "medium", p: true, g: "coaches-michhc", c: "coach-history", conf: ["b1g"], q: "Name a Michigan head coach since 2000 (interims count)",
    t: [
      ["John Beilein", "Juwan Howard", "Dusty May"],
      ["Tommy Amaker"],
      ["Brian Ellerbe"],
      [],
      ["Phil Martelli"]
    ] },
  { id: "osucoach", d: "medium", p: true, g: "coaches-osuhc", c: "coach-history", conf: ["b1g"], q: "Name an Ohio State head coach since 2000",
    t: [
      ["Thad Matta", "Chris Holtmann"],
      ["Jake Diebler"],
      [],
      [],
      ["Jim O'Brien|Jim OBrien"]
    ] },
  { id: "zonacoach", d: "medium", p: true, g: "coaches-zonahc", c: "coach-history", conf: ["b12"], q: "Name an Arizona head coach since 2000 (interims count)",
    t: [
      ["Sean Miller", "Tommy Lloyd", "Lute Olson"],
      [],
      ["Russ Pennell"],
      [],
      ["Kevin O'Neill|Kevin ONeill"]
    ] },
  { id: "uclacoach", d: "medium", p: true, g: "coaches-uclahc", c: "coach-history", conf: ["b1g"], q: "Name a UCLA head coach since 2000",
    t: [
      ["Mick Cronin", "Ben Howland", "Steve Alford"],
      [],
      ["Steve Lavin"],
      [],
      ["Murry Bartow"]
    ] },
  { id: "unccoach", d: "easy", p: true, g: "coaches-unchc", c: "coach-history", conf: ["acc"], q: "Name a North Carolina head coach since 2000",
    t: [
      ["Roy Williams", "Hubert Davis"],
      [],
      ["Matt Doherty"],
      [],
      ["Bill Guthridge"]
    ] },
  { id: "mdcoach", d: "medium", p: true, g: "coaches-mdhc", c: "coach-history", conf: ["b1g"], q: "Name a Maryland head coach since 2000 (interims count)",
    t: [
      ["Gary Williams", "Mark Turgeon", "Kevin Willard"],
      ["Buzz Williams"],
      [],
      [],
      ["Danny Manning"]
    ] },
  { id: "gtowncoach", d: "medium", p: true, g: "coaches-gtownhc", c: "coach-history", conf: ["be"], q: "Name a Georgetown head coach since 2000",
    t: [
      ["John Thompson III", "Patrick Ewing"],
      ["Ed Cooley"],
      [],
      [],
      ["Craig Esherick"]
    ] },
  { id: "novacoach", d: "medium", p: true, g: "coaches-novahc", c: "coach-history", conf: ["be"], q: "Name a Villanova head coach since 2000",
    t: [
      ["Jay Wright"],
      ["Kyle Neptune", "Kevin Willard"],
      [],
      [],
      ["Steve Lappas"]
    ] },
  { id: "uconncoach", d: "medium", p: true, g: "coaches-uconnhc", c: "coach-history", conf: ["be"], q: "Name a UConn head coach since 2000 (interims count)",
    t: [
      ["Jim Calhoun", "Dan Hurley"],
      ["Kevin Ollie"],
      [],
      [],
      ["George Blaney"]
    ] },
  { id: "b2b", d: "easy", q: "Name a school that has won back-to-back men's national titles",
    t: [
      ["Duke", "UConn|Connecticut", "Florida|UF"],
      ["UCLA"],
      ["Kentucky|UK"],
      ["Cincinnati", "San Francisco|USF"],
      ["Oklahoma State|Oklahoma A&M"]
    ] },
  { id: "champs00", d: "easy", q: "Name a men's national champion since 2000 (vacated titles count)",
    t: [
      ["UConn|Connecticut", "Duke", "North Carolina|UNC", "Kansas|KU"],
      ["Florida|UF", "Villanova|Nova", "Kentucky|UK", "Virginia|UVA", "Baylor", "Michigan"],
      ["Michigan State|MSU", "Syracuse", "Maryland"],
      [],
      ["Louisville"]
    ] },
  { id: "onechamps", d: "easy", q: "Name a #1 seed that won the men's national title from 2010 to 2025",
    t: [
      ["Duke", "Kentucky|UK", "UConn|Connecticut", "Kansas|KU"],
      ["North Carolina|UNC", "Villanova|Nova", "Virginia|UVA", "Florida|UF"],
      ["Baylor"],
      [],
      ["Louisville"]
    ] },
  { id: "mvpcollege", d: "easy", q: "Name a college attended by an NBA MVP from 2010 to 2025",
    t: [
      ["Kentucky|UK", "Davidson", "Texas|UT"],
      ["Kansas|KU", "UCLA"],
      ["Memphis"],
      [],
      ["Arizona State|ASU"]
    ] },
  { id: "no1college", d: "easy", q: "Name a college that produced a #1 overall NBA Draft pick (2010–2025)",
    t: [
      ["Duke", "Kentucky|UK"],
      ["Kansas|KU", "Arizona", "LSU"],
      ["Oklahoma State", "Georgia|UGA", "Washington|UW"],
      [],
      ["UNLV"]
    ] },
  { id: "coacharena", d: "medium", q: "Name a school whose home court or arena is named after a former coach",
    t: [
      ["Kentucky|UK", "Kansas|KU", "North Carolina|UNC"],
      ["Duke", "Butler"],
      ["Oklahoma State", "Arizona"],
      [],
      ["Western Kentucky|WKU"]
    ] },
  { id: "b1gff", d: "easy", conf: ["b1g"], q: "Name a current Big Ten school that made the men's Final Four since 2010",
    t: [
      ["Michigan State|MSU", "Michigan"],
      ["Wisconsin", "Purdue"],
      ["Ohio State|OSU", "Oregon"],
      [],
      ["UCLA"]
    ] },
  { id: "secff", d: "easy", conf: ["sec"], q: "Name a current SEC school that made the men's Final Four since 2010",
    t: [
      ["Kentucky|UK", "Florida|UF"],
      ["Auburn", "Alabama|Bama"],
      ["South Carolina"],
      [],
      ["Oklahoma|OU"]
    ] },
  { id: "accff", d: "easy", conf: ["acc"], q: "Name a current ACC school that made the men's Final Four since 2010",
    t: [
      ["Duke", "North Carolina|UNC"],
      ["Virginia|UVA", "Syracuse"],
      ["Miami", "NC State|North Carolina State"],
      [],
      ["Louisville"]
    ] },
  { id: "b12ff", d: "easy", conf: ["b12"], q: "Name a current Big 12 school that made the men's Final Four since 2010",
    t: [
      ["Kansas|KU", "Baylor"],
      ["Houston", "Texas Tech"],
      [],
      [],
      ["West Virginia|WVU"]
    ] },
  { id: "beff", d: "easy", conf: ["be"], q: "Name a current Big East school that made the men's Final Four since 2010",
    t: [
      ["UConn|Connecticut", "Villanova|Nova"],
      [],
      [],
      [],
      ["Butler"]
    ] },
  { id: "pac12left", d: "easy", conf: ["mid"], q: "Name a school that left the Pac-12 in 2024",
    t: [
      ["UCLA", "USC|Southern California", "Oregon", "Arizona"],
      ["Washington|UW", "Utah", "Colorado", "Arizona State|ASU"],
      ["California|Cal"],
      [],
      ["Stanford"]
    ] },
  { id: "s16_25", d: "medium", q: "Name a team that made the 2025 men's Sweet 16",
    t: [
      ["Duke", "Florida|UF", "Auburn", "Houston", "Kentucky|UK"],
      ["Alabama|Bama", "Tennessee|Vols", "Michigan State|MSU", "Michigan", "Arizona", "Texas Tech", "Purdue", "Maryland"],
      ["Arkansas", "BYU|Brigham Young"],
      [],
      ["Ole Miss|Mississippi"]
    ] },
  { id: "s16_24", d: "medium", q: "Name a team that made the 2024 men's Sweet 16",
    t: [
      ["UConn|Connecticut", "Purdue", "North Carolina|UNC", "Duke", "Houston"],
      ["Alabama|Bama", "Tennessee|Vols", "Arizona", "Gonzaga|Zags", "Marquette", "Creighton", "Illinois", "Iowa State|ISU"],
      ["NC State|North Carolina State", "San Diego State|SDSU"],
      [],
      ["Clemson"]
    ] },
  { id: "cardinals", d: "easy", q: "Name a Division I school nicknamed the Cardinals",
    t: [
      ["Louisville"],
      ["Ball State"],
      ["Incarnate Word|UIW"],
      [],
      ["Lamar"]
    ] },
  { id: "trojans", d: "easy", q: "Name a Division I school nicknamed the Trojans",
    t: [
      ["USC|Southern California"],
      ["Troy"],
      [],
      [],
      ["Little Rock|Arkansas-Little Rock|UALR"]
    ] },
  { id: "cowboys", d: "easy", q: "Name a Division I school nicknamed the Cowboys",
    t: [
      ["Oklahoma State|OSU"],
      ["Wyoming"],
      [],
      [],
      ["McNeese|McNeese State"]
    ] },
  { id: "broncos", d: "medium", q: "Name a Division I school nicknamed the Broncos",
    t: [
      ["Boise State"],
      ["Western Michigan|WMU"],
      [],
      [],
      ["Santa Clara"]
    ] },
  { id: "bison", d: "medium", q: "Name a Division I school nicknamed the Bison",
    t: [
      ["Howard"],
      ["North Dakota State|NDSU"],
      ["Bucknell"],
      [],
      ["Lipscomb"]
    ] },
  { id: "goldeneagles", d: "medium", q: "Name a Division I school nicknamed the Golden Eagles",
    t: [
      ["Marquette"],
      ["Southern Miss|Southern Mississippi"],
      ["Oral Roberts|ORU"],
      [],
      ["Tennessee Tech"]
    ] },
  { id: "rednick", d: "medium", q: "Name a Division I school with 'Red' in its nickname",
    t: [
      ["Texas Tech", "St. John's|St Johns|Saint Johns"],
      ["Cornell", "Arkansas State"],
      ["Miami (OH)|Miami Ohio|Miami of Ohio", "Seattle U|Seattle"],
      [],
      ["Southeast Missouri|SEMO|Southeast Missouri State"]
    ] },
  { id: "mississippi", d: "hard", q: "Name a Division I basketball school in Mississippi",
    t: [
      ["Ole Miss|Mississippi", "Mississippi State|Miss State"],
      ["Southern Miss|Southern Mississippi"],
      ["Jackson State", "Alcorn State|Alcorn"],
      [],
      ["Mississippi Valley State|MVSU"]
    ] },
  { id: "ffschools", d: "easy", ok: true, g: "ff-schools", c: "school-tournament", q: "Name a school that has reached the men's Final Four (vacated trips count)",
    t: [
      ["North Carolina|UNC", "Kentucky|UK", "Duke", "UCLA", "Kansas|KU", "Michigan State|MSU", "UConn|Connecticut", "Villanova|Nova", "Indiana|IU", "Louisville", "Michigan", "Gonzaga|Zags", "Florida|UF"],
      ["Ohio State|OSU", "Syracuse", "Arizona", "Houston", "Georgetown", "Illinois", "Oklahoma|OU", "Wisconsin", "Virginia|UVA", "Arkansas", "Cincinnati", "Oklahoma State|Oklahoma A&M", "Kansas State|K-State", "LSU", "UNLV", "Purdue", "Butler", "Baylor", "Auburn", "Texas Tech", "Memphis|Memphis State", "Maryland", "Texas|UT", "Marquette", "NC State|North Carolina State", "Oregon", "Alabama|Bama", "Loyola Chicago|Loyola"],
      ["Utah", "California|Cal", "Iowa", "San Francisco|USF", "Bradley", "CCNY|City College of New York|City College", "Colorado", "DePaul", "Georgia Tech", "Holy Cross", "La Salle", "Oregon State", "Providence", "St. John's|St Johns|Saint Johns", "Stanford", "Temple", "USC|Southern California", "West Virginia|WVU", "Wichita State", "South Carolina", "San Diego State|SDSU", "Florida Atlantic|FAU", "Miami", "George Mason", "VCU|Virginia Commonwealth", "Notre Dame", "Florida State|FSU", "Seton Hall", "Wake Forest", "Pittsburgh|Pitt", "Penn State", "Mississippi State", "Indiana State", "UTEP|Texas Western", "Iowa State", "Georgia|UGA"],
      ["Dartmouth", "NYU|New York University", "Charlotte|UNC Charlotte", "Dayton", "Drake", "Duquesne", "Jacksonville", "New Mexico State", "Penn|Pennsylvania", "Princeton", "Rutgers", "Santa Clara", "SMU|Southern Methodist", "St. Bonaventure|St Bonaventure|Saint Bonaventure", "Washington|UW", "Washington State", "Wyoming", "Minnesota", "UMass|Massachusetts", "Saint Joseph's|St Josephs|Saint Josephs", "Western Kentucky|WKU"],
      ["Seattle|Seattle U|Seattle University"]
    ] },
  { id: "ffstate", d: "medium", ok: true, g: "ff-schools", c: "school-tournament", q: "Name a school with 'State' in its name that has reached the men's Final Four",
    t: [
      ["Michigan State|MSU", "Ohio State|OSU", "NC State|North Carolina State"],
      ["Oklahoma State|Oklahoma A&M", "Kansas State|K-State", "San Diego State|SDSU", "Florida State|FSU", "Wichita State"],
      ["Iowa State", "Penn State", "Mississippi State", "Indiana State", "Oregon State"],
      ["New Mexico State"],
      ["Washington State"]
    ] },
  { id: "titlegame", d: "medium", ok: true, g: "title-game", c: "school-tournament", q: "Name a school that has played in the men's national championship game",
    t: [
      ["Duke", "North Carolina|UNC", "Kentucky|UK", "UCLA", "Kansas|KU", "UConn|Connecticut", "Michigan", "Villanova|Nova", "Gonzaga|Zags"],
      ["Indiana|IU", "Michigan State|MSU", "Ohio State|OSU", "Louisville", "Syracuse", "Arizona", "Florida|UF", "Georgetown", "Houston", "Virginia|UVA", "Baylor", "Butler", "Purdue", "Arkansas", "Marquette", "Maryland", "Wisconsin", "Illinois", "Texas Tech", "Cincinnati", "NC State|North Carolina State", "UNLV", "Memphis|Memphis State"],
      ["Oklahoma|OU", "Oklahoma State|Oklahoma A&M", "Utah", "California|Cal", "Georgia Tech", "San Diego State|SDSU", "Seton Hall", "Indiana State", "Florida State|FSU", "Stanford", "Oregon", "Loyola Chicago|Loyola", "La Salle", "San Francisco|USF", "Holy Cross", "UTEP|Texas Western", "West Virginia|WVU", "Kansas State|K-State", "St. John's|St Johns|Saint Johns", "Bradley"],
      ["Dartmouth", "NYU|New York University", "Wyoming", "CCNY|City College of New York|City College", "Iowa", "Dayton", "Jacksonville", "Washington State"],
      ["Seattle|Seattle U|Seattle University"]
    ] },
  { id: "naismith", d: "medium", p: true, ok: true, g: "npoy", c: "player-award", q: "Name a winner of the men's Naismith Player of the Year award",
    t: [
      ["Michael Jordan|MJ", "Larry Bird", "Kevin Durant", "Zion Williamson", "Cooper Flagg", "Tim Duncan", "Anthony Davis", "Blake Griffin", "Lew Alcindor|Kareem Abdul-Jabbar|Kareem", "Bill Walton", "Patrick Ewing", "Pete Maravich|Pistol Pete"],
      ["David Robinson", "Christian Laettner", "Shane Battier", "JJ Redick|J.J. Redick", "Tyler Hansbrough", "Jimmer Fredette", "Zach Edey", "Jalen Brunson", "Doug McDermott", "Buddy Hield", "Danny Manning", "Ralph Sampson", "Larry Johnson", "Kenyon Martin", "David Thompson", "Cameron Boozer"],
      ["Elton Brand", "Antawn Jamison", "Marcus Camby", "Glenn Robinson", "Evan Turner", "Frank Kaminsky", "Trey Burke", "Andrew Bogut", "Luka Garza", "Jason Williams|Jay Williams", "Johnny Dawkins", "Danny Ferry", "Mark Aguirre", "Austin Carr", "Scott May"],
      ["Lionel Simmons", "Calbert Cheaney", "TJ Ford|T.J. Ford", "Jameer Nelson", "Frank Mason III|Frank Mason", "Obi Toppin", "Oscar Tshiebwe", "Joe Smith", "Marques Johnson"],
      ["Butch Lee"]
    ] },
  { id: "nit", d: "medium", ok: true, g: "nit", c: "school-tournament", q: "Name a school that has won the NIT",
    t: [
      ["Kentucky|UK", "North Carolina|UNC", "UCLA", "Indiana|IU", "Michigan", "UConn|Connecticut", "Ohio State|OSU", "Villanova|Nova"],
      ["St. John's|St Johns|Saint Johns", "Bradley", "Dayton", "Memphis", "Stanford", "Virginia|UVA", "Minnesota", "Penn State", "South Carolina", "Xavier", "Seton Hall", "Texas|UT", "Baylor", "Purdue", "Maryland", "Marquette", "Louisville", "Wake Forest", "West Virginia|WVU", "Auburn", "Providence", "Temple"],
      ["Tulsa", "Virginia Tech", "Wichita State", "California|Cal", "Nebraska", "Vanderbilt|Vandy", "Southern Miss|Southern Mississippi", "BYU|Brigham Young", "TCU|Texas Christian", "George Washington|GW", "North Texas", "Fresno State", "St. Bonaventure|St Bonaventure|Saint Bonaventure", "Princeton", "Southern Illinois", "Holy Cross", "La Salle", "San Francisco|USF", "Utah", "DePaul", "Colorado", "Duquesne", "Saint Louis|SLU"],
      ["Chattanooga|UTC", "CCNY|City College of New York|City College"],
      ["LIU|Long Island|Long Island University"]
    ] },
  { id: "ffhost", d: "medium", ok: true, g: "ff-hosts", c: "tournament-sites", q: "Name a city that has hosted the men's Final Four or national championship game",
    t: [
      ["Indianapolis", "New Orleans", "San Antonio", "Houston", "Atlanta", "Kansas City", "New York|New York City|NYC"],
      ["Seattle", "Minneapolis", "Louisville", "St. Louis|Saint Louis", "Glendale", "Arlington", "Detroit", "Philadelphia", "Los Angeles|LA"],
      ["Dallas", "Denver", "Charlotte", "Lexington", "Salt Lake City", "Albuquerque", "San Diego", "East Rutherford", "St. Petersburg|Saint Petersburg", "Greensboro"],
      ["Portland", "College Park", "Evanston"],
      ["Daly City"]
    ] },
  { id: "pac12ever", d: "easy", ok: true, g: "conf-pac12", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Pac-12 (including its Pac-8 and Pac-10 eras) in men's basketball",
    t: [
      ["UCLA", "Arizona", "USC|Southern California", "Oregon"],
      ["Stanford", "California|Cal", "Washington|UW", "Arizona State|ASU", "Colorado", "Utah"],
      ["Oregon State"],
      [],
      ["Washington State|Wazzu"]
    ] },
  { id: "multititle", d: "medium", ok: true, g: "title-schools", c: "school-titles", q: "Name a school that has won multiple men's national titles",
    t: [
      ["Kentucky|UK", "North Carolina|UNC", "Duke", "UCLA", "UConn|Connecticut", "Kansas|KU"],
      ["Indiana|IU", "Villanova|Nova", "Florida|UF", "Michigan State|MSU", "Louisville", "Michigan"],
      ["NC State|North Carolina State", "Cincinnati"],
      ["Oklahoma State|Oklahoma A&M"],
      ["San Francisco|USF"]
    ] },
  { id: "multicoach", d: "hard", p: true, ok: true, g: "title-coaches", c: "coach-accomplishment", q: "Name a head coach who won more than one men's national title",
    t: [
      ["John Wooden", "Mike Krzyzewski|Coach K", "Roy Williams", "Dean Smith", "Bob Knight|Bobby Knight", "Bill Self", "Dan Hurley", "Jay Wright"],
      ["Adolph Rupp", "Jim Calhoun", "Billy Donovan", "Rick Pitino"],
      ["Denny Crum"],
      ["Hank Iba", "Branch McCracken", "Phil Woolpert"],
      ["Ed Jucker"]
    ] },
  { id: "iuhc", d: "easy", p: true, ok: true, g: "coaches-iuhc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Indiana men's basketball",
    t: [
      ["Bob Knight|Bobby Knight", "Tom Crean", "Mike Woodson"],
      ["Archie Miller", "Kelvin Sampson", "Mike Davis", "Darian DeVries", "Branch McCracken"],
      ["Dan Dakich", "Lou Watson", "Everett Dean", "Jerry Oliver", "Harry C. Good|Harry Good"],
      ["Leslie Mann|Les Mann", "George Levis", "Ewald O. Stiehm|Ewald Stiehm|Jumbo Stiehm", "Dana Evans", "Guy Lowman", "Allan Williford", "Arthur Berndt", "Arthur Powell", "James Kase", "Oscar Rackle", "John Georgen", "Robert Harris", "Ed Cook", "James M. Sheldon|James Sheldon", "Zora Clevenger", "Willis Coval", "Phelps Darby"],
      ["James H. Horne|James Horne"]
    ] },
  { id: "ukhc", d: "easy", p: true, ok: true, g: "coaches-ukhc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Kentucky men's basketball",
    t: [
      ["Adolph Rupp", "John Calipari", "Rick Pitino", "Tubby Smith"],
      ["Mark Pope", "Joe B. Hall|Joe Hall", "Eddie Sutton", "Billy Gillispie"],
      ["John Mauer", "Basil Hayden"],
      ["George Buchheit", "Ray Eklund", "Clarence Applegran", "Andrew Gill", "Stanley A. Boles|Stanley Boles", "William P. Tuttle|William Tuttle", "James Park", "Alpha Brumage", "John J. Tigert|John Tigert", "Edwin Sweetland", "Harold Iddings", "R.E. Spahr|RE Spahr"],
      ["W. W. H. Mustaine|WWH Mustaine|Mustaine"]
    ] },
  { id: "dukehc", d: "easy", p: true, ok: true, g: "coaches-dukehc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Duke men's basketball",
    t: [
      ["Mike Krzyzewski|Coach K", "Jon Scheyer"],
      ["Vic Bubas", "Bill Foster|Bill E. Foster", "Eddie Cameron"],
      ["Bucky Waters", "Harold Bradley", "Gerry Gerard", "Pete Gaudet", "Neill McGeachy"],
      ["George Buchheit", "Jessie Burbage", "James Baldwin", "Floyd Egan", "Walter Rothensies", "Henry Cole", "Charles Doak|Chick Doak", "Bob Doak", "Noble Clay", "Joseph Brinn"],
      ["Wilbur Wade Card|Cap Card"]
    ] },
  { id: "unchc", d: "easy", p: true, ok: true, g: "coaches-unchc", c: "coach-history", conf: ["acc"], q: "Name a head coach of North Carolina men's basketball",
    t: [
      ["Dean Smith", "Roy Williams", "Hubert Davis"],
      ["Michael Malone|Mike Malone", "Frank McGuire", "Matt Doherty", "Bill Guthridge"],
      ["Ben Carnevale", "Tom Scott", "Bill Lange"],
      ["Walter Skidmore", "Bo Shepard", "James Ashmore", "Harlan Sanborn", "Monk McDonald", "Norman Shepard", "Fred Boye", "Howell Peacock", "Charles Doak|Chick Doak"],
      ["Nat Cartmell"]
    ] },
  { id: "uclahc", d: "easy", p: true, ok: true, g: "coaches-uclahc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of UCLA men's basketball",
    t: [
      ["John Wooden", "Mick Cronin", "Ben Howland", "Steve Alford", "Larry Brown"],
      ["Jim Harrick", "Steve Lavin", "Gene Bartow", "Walt Hazzard"],
      ["Gary Cunningham", "Larry Farmer", "Murry Bartow", "Wilbur Johns"],
      ["Caddy Works"],
      ["Fred Cozens"]
    ] },
  { id: "louhc", d: "easy", p: true, ok: true, g: "coaches-louhc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Louisville men's basketball",
    t: [
      ["Rick Pitino", "Denny Crum"],
      ["Chris Mack", "Kenny Payne", "Pat Kelsey", "Bernard Hickman|Peck Hickman"],
      ["John Dromo", "David Padgett", "Mike Pegues", "Howard Stacey"],
      ["Fred Enke", "Tom King", "C. V. Money|CV Money", "Laurie Apitz", "John Heldman Jr.|John Heldman", "Edward Weber", "John O'Rourke", "Jimmie Powers", "Tuley Brucker", "Earl Ford", "Ed Bowman", "Harold Church", "Walter Casey"],
      ["William Gardiner"]
    ] },
  { id: "purduehc", d: "easy", p: true, ok: true, g: "coaches-purduehc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Purdue men's basketball",
    t: [
      ["Gene Keady", "Matt Painter"],
      ["Piggy Lambert|Ward Lambert", "Lee Rose", "Fred Schaus", "George King"],
      ["Ray Eddy", "Mel Taube"],
      ["Ralph Jones", "J.J. Maloney|JJ Maloney", "R.E. Vaughn|RE Vaughn", "E. J. Stewart|EJ Stewart", "C.B. Jamison|CB Jamison", "James Nufer", "C.I. Freeman|CI Freeman", "Charles Best", "Alpha Jamison"],
      ["F. Homer Curtis|Homer Curtis"]
    ] },
  { id: "msuhc", d: "easy", p: true, ok: true, g: "coaches-msuhc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Michigan State men's basketball",
    t: [
      ["Tom Izzo", "Jud Heathcote"],
      ["Gus Ganakas", "Pete Newell", "Forddy Anderson"],
      ["John Benington", "Al Kircher", "Benjamin Van Alstyne|Ben Van Alstyne"],
      ["John Kobs", "Mysterious Walker", "Lyman Frimodig", "George Gauthier", "John Macklin", "Chester Brewer", "George Denman"],
      ["Charles Bemies"]
    ] },
  { id: "osuhc", d: "easy", p: true, ok: true, g: "coaches-osuhc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Ohio State men's basketball",
    t: [
      ["Thad Matta", "Chris Holtmann", "Fred Taylor"],
      ["Jake Diebler", "Jim O'Brien", "Gary Williams", "Randy Ayers", "Eldon Miller"],
      ["Floyd Stahl", "Tippy Dye", "Harold Olsen"],
      ["George Trautman", "Lynn St. John", "Sox Raymond|Stockton Raymond", "Thomas Kibler"],
      ["D. C. Huddleson|DC Huddleson"]
    ] },
  { id: "zonahc", d: "easy", p: true, ok: true, g: "coaches-zonahc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Arizona men's basketball",
    t: [
      ["Lute Olson", "Sean Miller", "Tommy Lloyd"],
      ["Fred Snowden", "Kevin O'Neill", "Russ Pennell"],
      ["Fred Enke", "Bruce Larson", "Ben Lindsey", "Jim Rosborough", "Pop McKale|J.F. McKale"],
      ["Walter Davis", "Basil Stanley", "James Pierce", "Raymond L. Quigley|Raymond Quigley", "Frank L. Kleeberger|Frank Kleeberger"],
      ["Orin A. Kates|Orin Kates"]
    ] },
  { id: "uconnhc", d: "easy", p: true, ok: true, g: "coaches-uconnhc", c: "coach-history", conf: ["be"], q: "Name a head coach of UConn men's basketball",
    t: [
      ["Jim Calhoun", "Dan Hurley", "Kevin Ollie"],
      ["Dom Perno", "Dee Rowe", "Hugh Greer"],
      ["Fred Shabel", "Burr Carlson", "George Wigton", "Don White"],
      ["Blair Gullion", "J. O. Christian|JO Christian", "John Heldman Jr.|John Heldman", "Louis Alexander", "Sumner Dole", "Roy J. Guyer|Roy Guyer", "J. Wilder Tasker|Wilder Tasker", "Ross Swartz"],
      ["John F. Donahue|John Donahue"]
    ] },
  { id: "michhc", d: "easy", p: true, ok: true, g: "coaches-michhc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Michigan men's basketball",
    t: [
      ["John Beilein", "Juwan Howard", "Dusty May", "Steve Fisher"],
      ["Mike Boynton", "Tommy Amaker", "Bill Frieder", "Johnny Orr"],
      ["Brian Ellerbe", "Dave Strack", "Bennie Oosterbaan"],
      ["William Perigo|Bill Perigo", "Ernest McCoy", "Osborne Cowles|Ozzie Cowles", "Frank Cappon", "George Veenker", "E. J. Mather|EJ Mather", "Elmer Mitchell"],
      ["George D. Corneal|George Corneal"]
    ] },
  { id: "illinihc", d: "medium", p: true, ok: true, g: "coaches-illinihc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Illinois men's basketball",
    t: [
      ["Bill Self", "Bruce Weber", "Lou Henson", "Brad Underwood", "Lon Kruger"],
      ["John Groce", "Gene Bartow", "Harry Combes", "Harv Schmidt"],
      ["Douglas R. Mills|Doug Mills", "J. Craig Ruby|Craig Ruby", "Jamall Walker", "Ralph Jones"],
      ["Frank Winters", "Thomas E. Thompson|Thomas Thompson", "Herb Juul", "Fletcher Lane", "Frank L. Pinckney|Frank Pinckney"],
      ["Elwood Brown"]
    ] },
  { id: "ndhc", d: "medium", p: true, ok: true, g: "coaches-ndhc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Notre Dame men's basketball",
    t: [
      ["Mike Brey", "Digger Phelps", "Micah Shrewsberry"],
      ["John MacLeod", "Matt Doherty", "Moose Krause", "George Keogan"],
      ["John Jordan", "John Dee", "Elmer Ripley", "Jesse Harper", "Gus Dorais"],
      ["Clem Crowe", "Walter Halas", "Bill Nelson", "Bertram Maris", "J. Fred Powers|Fred Powers"],
      ["Frank E. Hering|Frank Hering"]
    ] },
  { id: "novahc", d: "medium", p: true, ok: true, g: "coaches-novahc", c: "coach-history", conf: ["be"], q: "Name a head coach of Villanova men's basketball",
    t: [
      ["Jay Wright", "Rollie Massimino"],
      ["Kevin Willard", "Kyle Neptune", "Steve Lappas"],
      ["Jack Kraft", "Al Severance|Alexander Severance"],
      ["George Jacobs|Doc Jacobs", "John C. Cashman|John Cashman"],
      ["Michael Saxe"]
    ] },
  { id: "gtownhc", d: "medium", p: true, ok: true, g: "coaches-gtownhc", c: "coach-history", conf: ["be"], q: "Name a head coach of Georgetown men's basketball",
    t: [
      ["John Thompson Jr.|John Thompson", "Patrick Ewing", "John Thompson III|JT3", "Ed Cooley"],
      ["Craig Esherick", "Elmer Ripley"],
      ["John Magee", "Tommy O'Keefe", "Tom Nolan", "Buddy Jeannette"],
      ["Buddy O'Grady", "Ken Engles", "Fred Mesmer", "John Colrick", "Bill Dudack", "Jackie Maloney", "John O'Reilly", "James Colliflower"],
      ["Maurice Joyce"]
    ] },
  { id: "mdhc", d: "medium", p: true, ok: true, g: "coaches-mdhc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Maryland men's basketball",
    t: [
      ["Gary Williams", "Lefty Driesell", "Mark Turgeon"],
      ["Kevin Willard", "Buzz Williams", "Bob Wade"],
      ["Danny Manning", "Bud Millikan"],
      ["Frank Fellows", "Flucie Stewart"],
      ["H. Burton Shipley|Burton Shipley"]
    ] },
  { id: "ufhc", d: "easy", p: true, ok: true, g: "coaches-ufhc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Florida men's basketball",
    t: [
      ["Billy Donovan", "Todd Golden", "Lon Kruger"],
      ["Mike White", "Norm Sloan"],
      ["Tommy Bartlett", "John Lotz", "Don DeVoe", "John Mauer", "Al Pinkins"],
      ["Ed Visscher", "Spurgeon Cherry", "Sam J. McAllister|Sam McAllister", "Josh Cody", "Ben Clemons", "Brady Cowell", "James L. White|James White", "Check Byrd", "William G. Kline|William Kline"],
      ["C. J. McCoy|CJ McCoy"]
    ] },
  { id: "texashc", d: "easy", p: true, ok: true, g: "coaches-texashc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Texas men's basketball",
    t: [
      ["Rick Barnes", "Shaka Smart", "Chris Beard", "Sean Miller"],
      ["Rodney Terry", "Tom Penders", "Abe Lemons"],
      ["Bob Weltlich", "Leon Black", "Harold Bradley", "Marshall Hughes", "Thurman Hull", "Jack Gray"],
      ["Bully Gilstrap", "Marty Karow", "Ed Olle", "Fred Walker", "E. J. Stewart|EJ Stewart", "Milton Romney", "Berry Whitaker", "Eugene Van Gent", "Roy Henderson", "L. Theo Bellmont|Theo Bellmont", "Carl C. Taylor|Carl Taylor", "J. Burton Rix|Burton Rix", "W. E. Metzenthin|Metzenthin"],
      ["Magnus Mainland"]
    ] },
  { id: "bamahc", d: "easy", p: true, ok: true, g: "coaches-bamahc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Alabama men's basketball",
    t: [
      ["Nate Oats", "Avery Johnson", "Mark Gottfried", "Anthony Grant"],
      ["Wimp Sanderson", "C. M. Newton|CM Newton", "David Hobbs"],
      ["John Brannen", "Hayden Riley", "Eugene Lambert", "John Dee", "Floyd Burdette", "Hank Crisp"],
      ["Malcolm Laney", "Paul Burnum", "Charles A. Bernier|Charles Bernier", "Bill Moore", "Yancey Goodall", "B. L. Noojin|BL Noojin", "Thomas Kelley", "Griff Harsh"],
      ["D. V. Graves|DV Graves"]
    ] },
  { id: "tennhc", d: "easy", p: true, ok: true, g: "coaches-tennhc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Tennessee men's basketball",
    t: [
      ["Rick Barnes", "Bruce Pearl", "Cuonzo Martin"],
      ["Buzz Peterson", "Kevin O'Neill", "Ray Mears", "Jerry Green", "Donnie Tyndall"],
      ["Don DeVoe", "Wade Houston", "Cliff Wettig", "John Sines", "Emmett Lowery", "John Mauer"],
      ["Blair Gullion", "W.H. Britton|WH Britton", "Mark Banks", "R.H. Fitzgerald|RH Fitzgerald", "John R. Bender|John Bender", "Zora Clevenger", "Alex Stone"],
      ["Robert C. Whitaker|Robert Whitaker"]
    ] },
  { id: "arkhc", d: "easy", p: true, ok: true, g: "coaches-arkhc", c: "coach-history", conf: ["sec"], q: "Name a head coach of Arkansas men's basketball",
    t: [
      ["John Calipari", "Nolan Richardson", "Eddie Sutton", "Eric Musselman", "Mike Anderson"],
      ["Stan Heath", "John Pelphrey"],
      ["Lanny Van Eman", "Duddy Waller", "Glen Rose"],
      ["Presley Askew", "Eugene Lambert", "Charles Bassett"],
      ["Francis Schmidt"]
    ] },
  { id: "zagshc", d: "medium", p: true, ok: true, g: "coaches-zagshc", c: "coach-history", conf: ["mid"], q: "Name a head coach of Gonzaga men's basketball",
    t: [
      ["Mark Few", "Dan Monson"],
      ["Dan Fitzgerald", "Jay Hillock", "Hank Anderson"],
      ["Adrian Buoncristiani", "L. T. Underwood|LT Underwood", "Claude McGrath", "Gus Dorais"],
      ["Gordon C. White|Gordon White", "Eugene Wozny", "Charles Henry", "Bill Frazier", "Perry Ten Eyck", "Sam Dagly", "Clipper Smith|Maurice Smith", "Edward Geheves", "Jimmy Condon", "John F. McGough|John McGough", "William S. Higgins|William Higgins", "Robert E. Harmon|Robert Harmon", "Ed Mulholland", "Fred Burns", "Frank McKevitt", "William Mulligan"],
      ["George Varnell"]
    ] },
  { id: "wischc", d: "medium", p: true, ok: true, g: "coaches-wischc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Wisconsin men's basketball",
    t: [
      ["Bo Ryan", "Greg Gard", "Dick Bennett"],
      ["Stan Van Gundy", "Stu Jackson", "Steve Yoder", "Bud Foster"],
      ["Brad Soderberg", "Bill Cofield", "John Powless", "John Erickson", "Walter Meanwell|Doc Meanwell"],
      ["Guy Lowman", "Haskell Noyes", "Emmett Angell"],
      ["James C. Elsom|James Elsom"]
    ] },
  { id: "iowahc", d: "medium", p: true, ok: true, g: "coaches-iowahc", c: "coach-history", conf: ["b1g"], q: "Name a head coach of Iowa men's basketball",
    t: [
      ["Lute Olson", "Fran McCaffery", "Steve Alford", "Tom Davis"],
      ["Ben McCollum", "George Raveling", "Ralph Miller", "Todd Lickliter"],
      ["Dick Schultz", "Sharm Scheuerman", "Bucky O'Connor", "Pops Harrison", "Rollie Williams", "Sam Barry"],
      ["James Ashmore", "Edwin Bannick", "Maury Kent", "Floyd Thomas", "Walter Stewart", "John Griffith", "John Chalmers", "Fred Bailey"],
      ["Ed Rule"]
    ] },
  { id: "memhc", d: "medium", p: true, ok: true, g: "coaches-memhc", c: "coach-history", conf: ["mid"], q: "Name a head coach of Memphis men's basketball",
    t: [
      ["Penny Hardaway", "John Calipari", "Josh Pastner", "Larry Finch"],
      ["Tubby Smith", "Dana Kirk", "Gene Bartow", "Tic Price"],
      ["Johnny Jones", "Wayne Yates", "Moe Iba", "Dean Ehlers", "Bob Vanatta"],
      ["Eugene Lambert", "McCoy Tarry", "Zach Curlin", "Lester Barnard", "W. H. DePriest|WH DePriest"],
      ["H. Kirk Grantham|Kirk Grantham"]
    ] },
  { id: "cincyhc", d: "medium", p: true, ok: true, g: "coaches-cincyhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Cincinnati men's basketball",
    t: [
      ["Bob Huggins", "Mick Cronin", "Ed Jucker"],
      ["Wes Miller", "Jerrod Calhoun", "John Brannen", "Andy Kennedy"],
      ["Tony Yates", "Ed Badger", "Gale Catlett", "Tay Baker", "George Smith"],
      ["John Wiethe", "Ray Farnham", "Bob Reuss", "Clark Ballard", "Rip Van Winkle", "Tay Brown", "John Halliday", "Frank E. Rice|Frank Rice", "Boyd Chambers", "Whitelaw Morrison", "Ion Cortright", "George Little", "Russ Easton", "C. A. Shroetter|CA Shroetter", "Amos Foster", "Anthony Chez"],
      ["Henry S. Pratt|Henry Pratt"]
    ] },
  { id: "butlerhc", d: "medium", p: true, ok: true, g: "coaches-butlerhc", c: "coach-history", conf: ["be"], q: "Name a head coach of Butler men's basketball",
    t: [
      ["Brad Stevens", "Thad Matta", "Chris Holtmann"],
      ["LaVall Jordan", "Tony Hinkle", "Todd Lickliter", "Barry Collier", "Ronald Nored"],
      ["Brandon Miller", "Joe Sexson", "George Theofanis", "Frank Hedden"],
      ["Harlan Page", "F. E. Ellis|FE Ellis", "Joe Mullane", "G. Cullen Thomas|Cullen Thomas", "Bill Diddle", "Walter Gipe", "Joe McCrea", "Jack McKay", "Art Guedel", "Edgar Wingard", "Ralph Jones", "Walter F. Kelly|Walter Kelly"],
      ["James L. Zink|James Zink"]
    ] },
  { id: "xavierhc", d: "medium", p: true, ok: true, g: "coaches-xavierhc", c: "coach-history", conf: ["be"], q: "Name a head coach of Xavier men's basketball",
    t: [
      ["Sean Miller", "Chris Mack", "Thad Matta", "Skip Prosser"],
      ["Travis Steele", "Richard Pitino", "Pete Gillen"],
      ["Bob Staak", "Tay Baker", "Dick Campbell", "George Krajack", "Don Ruberg", "Jim McCafferty", "Ned Wulk"],
      ["Lew Hirt", "Ed Burns", "Clem Crowe", "Joe Meyer"],
      ["Harry Gilligan"]
    ] },
  { id: "creightonhc", d: "medium", p: true, ok: true, g: "coaches-creightonhc", c: "coach-history", conf: ["be"], q: "Name a head coach of Creighton men's basketball",
    t: [
      ["Greg McDermott", "Dana Altman"],
      ["Alan Huss", "Willis Reed", "Eddie Sutton", "Tony Barone"],
      ["Rick Johnson", "Tom Apke", "Red McManus", "Tommy Thomsen", "Subby Salerno"],
      ["Duce Belford", "Eddie Hickey", "Arthur A. Schabinger|Arthur Schabinger", "Charles Kearney", "Eddie Mulholland"],
      ["Thomas E. Millis|Thomas Millis"]
    ] },
  { id: "twoschoolff", d: "hard", p: true, ok: true, g: "coach-ff", c: "coach-accomplishment", q: "Name a head coach who took two different schools to the men's Final Four",
    t: [
      ["Rick Pitino", "John Calipari", "Roy Williams"],
      ["Larry Brown", "Lute Olson", "Eddie Sutton", "Bob Huggins", "Kelvin Sampson", "Jim Larranaga|Jim Larrañaga", "Dusty May"],
      ["Lon Kruger", "Frank McGuire", "Gene Bartow", "Lou Henson"],
      ["Hugh Durham", "Lee Rose", "Jack Gardner"],
      ["Forddy Anderson"]
    ] },
  { id: "ffonce", d: "hard", ok: true, g: "ff-schools", c: "school-tournament", q: "Name a school that has reached the men's Final Four exactly once (vacated trips count)",
    t: [
      ["Notre Dame", "Texas Tech", "Alabama|Bama", "Miami", "San Diego State|SDSU", "Florida Atlantic|FAU", "South Carolina", "VCU|Virginia Commonwealth", "George Mason"],
      ["Florida State|FSU", "Georgia|UGA", "Iowa State", "Penn State", "Pittsburgh|Pitt", "Seton Hall", "Wake Forest", "Indiana State", "Mississippi State", "Rutgers", "UMass|Massachusetts", "Minnesota", "Washington|UW"],
      ["UTEP|Texas Western", "Princeton", "Penn|Pennsylvania", "Dayton", "Charlotte|UNC Charlotte", "Western Kentucky|WKU", "Saint Joseph's|St Josephs|Saint Josephs", "SMU|Southern Methodist", "Drake"],
      ["Duquesne", "Jacksonville", "New Mexico State", "Santa Clara", "St. Bonaventure|St Bonaventure|Saint Bonaventure", "Washington State", "Wyoming"],
      ["Seattle|Seattle U|Seattle University"]
    ] },
  { id: "neverwon", d: "hard", ok: true, g: "title-game", c: "school-tournament", q: "Name a school that has played in the men's national title game but never won it",
    t: [
      ["Gonzaga|Zags", "Purdue", "Houston", "Illinois", "Butler"],
      ["Texas Tech", "San Diego State|SDSU", "Oklahoma|OU", "Georgia Tech", "Memphis|Memphis State", "West Virginia|WVU", "Iowa", "Kansas State|K-State"],
      ["Florida State|FSU", "Seton Hall", "Indiana State", "St. John's|St Johns|Saint Johns", "Bradley", "Dayton"],
      ["Jacksonville", "Washington State", "Dartmouth", "NYU|New York University"],
      ["Seattle|Seattle U|Seattle University"]
    ] },
  { id: "mopnotchamp", d: "hard", p: true, ok: true, g: "mop", c: "player-award", q: "Name a Final Four Most Outstanding Player whose team did not win the title",
    t: [
      ["Hakeem Olajuwon|Akeem Olajuwon", "Jerry West", "Wilt Chamberlain"],
      ["Elgin Baylor", "Bill Bradley", "Jerry Lucas"],
      ["Art Heyman", "Howard Porter"],
      ["Jerry Chambers", "Hal Lear", "B.H. Born|BH Born"],
      ["Jimmy Hull"]
    ] },
  { id: "a10ever", d: "medium", ok: true, g: "conf-a10ever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Atlantic 10 in men's basketball",
    t: [
      ["Dayton", "VCU|Virginia Commonwealth", "Xavier", "Villanova|Nova", "Saint Louis|SLU"],
      ["Saint Joseph's|St Josephs|Saint Josephs", "Davidson", "Temple", "Rhode Island|URI", "Richmond", "George Mason", "West Virginia|WVU", "Butler", "Loyola Chicago|Loyola", "UMass|Massachusetts", "Pittsburgh|Pitt", "Rutgers"],
      ["St. Bonaventure|St Bonaventure|Saint Bonaventure", "George Washington|GW", "La Salle", "Penn State", "Virginia Tech"],
      ["Duquesne", "Fordham"],
      ["Charlotte|UNC Charlotte"]
    ] },
  { id: "wccever", d: "medium", ok: true, g: "conf-wccever", c: "conference", conf: ["mid"], q: "Name a school that has played men's basketball in the West Coast Conference",
    t: [
      ["Gonzaga|Zags", "Saint Mary's|St Marys|Saint Marys", "BYU|Brigham Young"],
      ["San Francisco|USF", "Santa Clara", "Pepperdine", "Loyola Marymount|LMU", "Portland", "San Diego|USD", "UNLV"],
      ["Pacific", "Seattle|Seattle U", "San Jose State", "Nevada", "Washington State|Wazzu", "Oregon State"],
      ["Fresno State", "Denver"],
      ["UC Santa Barbara|UCSB"]
    ] },
  { id: "mwcever", d: "medium", ok: true, g: "conf-mwcever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Mountain West in men's basketball",
    t: [
      ["San Diego State|SDSU", "UNLV", "BYU|Brigham Young", "Utah", "New Mexico"],
      ["Boise State", "Utah State", "Colorado State", "Nevada", "Fresno State", "Wyoming", "TCU|Texas Christian"],
      ["Air Force", "San Jose State", "Grand Canyon|GCU", "UTEP", "Hawaii|Hawaiʻi"],
      [],
      ["UC Davis"]
    ] },
  { id: "aacever", d: "medium", ok: true, g: "conf-aacever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the American Athletic Conference in men's basketball",
    t: [
      ["Memphis", "Houston", "UConn|Connecticut", "Cincinnati", "Louisville", "Wichita State"],
      ["Temple", "SMU|Southern Methodist", "UCF|Central Florida", "Florida Atlantic|FAU", "Tulsa", "South Florida|USF", "Rutgers", "Charlotte|UNC Charlotte", "UAB|Alabama-Birmingham"],
      ["Tulane", "East Carolina|ECU", "North Texas"],
      ["Rice"],
      ["UTSA|Texas-San Antonio"]
    ] },
  { id: "mvcever", d: "hard", ok: true, g: "conf-mvcever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Missouri Valley Conference in men's basketball",
    t: [
      ["Creighton", "Wichita State", "Kansas|KU", "Drake", "Bradley", "Indiana State", "Loyola Chicago|Loyola", "Missouri State", "Cincinnati", "Louisville"],
      ["Northern Iowa|UNI", "Illinois State", "Southern Illinois|SIU", "Evansville", "Valparaiso|Valpo", "Belmont", "Murray State", "UIC|Illinois-Chicago", "Saint Louis|SLU", "Memphis|Memphis State", "Houston", "Tulsa", "Oklahoma State|Oklahoma A&M", "Missouri|Mizzou", "Iowa", "Iowa State", "Kansas State|K-State", "Nebraska", "Oklahoma|OU", "New Mexico State"],
      ["North Texas|North Texas State", "Butler", "Detroit|Detroit Mercy", "West Texas State|West Texas A&M", "Washington University|WashU|Washington University in St. Louis"],
      ["Washburn"],
      ["Grinnell"]
    ] },
  { id: "macever", d: "medium", ok: true, g: "conf-macever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Mid-American Conference in men's basketball",
    t: [
      ["Ohio", "Kent State", "Toledo", "Miami (OH)|Miami Ohio|Miami of Ohio|Miami", "Ball State"],
      ["Akron", "Buffalo", "Bowling Green", "Central Michigan", "Eastern Michigan", "Western Michigan", "Northern Illinois|NIU", "UMass|Massachusetts", "Marshall", "Butler", "Cincinnati"],
      ["Wayne State|Wayne"],
      [],
      ["Western Reserve|Case Western|Case Western Reserve"]
    ] },
  { id: "cusaever", d: "medium", ok: true, g: "conf-cusaever", c: "conference", conf: ["mid"], q: "Name a school that has been a member of the Conference USA in men's basketball",
    t: [
      ["Memphis", "Louisville", "Cincinnati", "Houston", "Marquette", "UAB|Alabama-Birmingham", "Saint Louis|SLU"],
      ["DePaul", "Charlotte|UNC Charlotte", "Southern Miss|Southern Mississippi", "Tulane", "Tulsa", "UTEP", "SMU|Southern Methodist", "UCF|Central Florida", "Western Kentucky|WKU", "Middle Tennessee|MTSU", "Marshall", "Old Dominion|ODU", "Florida Atlantic|FAU", "South Florida|USF", "East Carolina|ECU", "TCU|Texas Christian", "Rice", "North Texas", "Liberty", "Louisiana Tech", "New Mexico State"],
      ["UTSA|Texas-San Antonio", "Jacksonville State", "Sam Houston|Sam Houston State", "Kennesaw State", "Missouri State"],
      ["FIU|Florida International"],
      ["Delaware"]
    ] },
  { id: "naismithcoy", d: "medium", p: true, ok: true, g: "coach-awards", c: "coach-accomplishment", q: "Name a winner of the men's Naismith Coach of the Year award",
    t: [
      ["Mike Krzyzewski|Coach K", "Bob Knight|Bobby Knight", "Dean Smith", "Roy Williams", "John Calipari", "Bill Self", "Jay Wright", "Rick Pitino", "Dan Hurley"],
      ["Mark Few", "Tony Bennett", "Jim Boeheim", "Tubby Smith", "Larry Brown", "Nolan Richardson", "Ben Howland", "Rick Barnes", "Jim Larranaga|Jim Larrañaga", "Tommy Lloyd", "Ed Cooley"],
      ["Bruce Weber", "Jamie Dixon", "Steve Fisher", "Gregg Marshall", "Anthony Grant", "Jerome Tang", "Jim Harrick", "Bobby Cremins", "Mike Montgomery", "Bill Guthridge", "Phil Martelli"],
      ["Randy Ayers"],
      ["Rod Barnes"]
    ] },
  { id: "cousy", d: "medium", p: true, ok: true, g: "cousy", c: "player-award", q: "Name a winner of the Bob Cousy Award (top college point guard)",
    t: [
      ["Ja Morant", "Jalen Brunson", "Kemba Walker", "Trey Burke"],
      ["Shabazz Napier", "Tyler Ulis", "Frank Mason III|Frank Mason", "Payton Pritchard", "Ty Lawson", "Raymond Felton", "Jameer Nelson", "Braden Smith", "Collin Gillespie", "Ayo Dosunmu"],
      ["Kendall Marshall", "Tristen Newton", "Markquis Nowell", "Delon Wright", "Greivis Vasquez", "D.J. Augustin|DJ Augustin", "Darius Acuff"],
      ["Acie Law"],
      ["Dee Brown"]
    ] },
  // ── Batch 5 (Nov 18, 2026): Big 12 + ACC head-coach histories. Sources: Wikipedia coach lists, checked Nov 2026.
  { id: "kuhc", d: "easy", p: true, ok: true, g: "coaches-kuhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Kansas men's basketball (interims count)",
    t: [["Bill Self", "Roy Williams", "Larry Brown"],
        ["Phog Allen|Forrest Allen|Forrest Phog Allen", "James Naismith", "Ted Owens"],
        ["Dick Harp", "Norm Roberts"],
        ["William O. Hamilton|W.O. Hamilton|William Hamilton", "Howard Engleman"],
        ["Karl Schlademan"]] },
  { id: "ttuhc", d: "easy", p: true, ok: true, g: "coaches-ttuhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Texas Tech men's basketball",
    t: [["Bob Knight|Bobby Knight", "Chris Beard", "Grant McCasland"],
        ["Tubby Smith", "Mark Adams", "Pat Knight", "Billy Gillispie", "James Dickey"],
        ["Gerald Myers", "Chris Walker", "Bob Bass", "Gene Gibson"],
        ["Polk Robison", "Berl Huffman", "Virgil Ballard", "Dell Morgan", "Victor Payne", "Grady Higginbotham"],
        ["W. L. Golightly|WL Golightly|W.L. Golightly"]] },
  { id: "okstatehc", d: "easy", p: true, ok: true, g: "coaches-okstatehc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Oklahoma State men's basketball",
    t: [["Eddie Sutton", "Henry Iba|Hank Iba", "Mike Boynton", "Steve Lutz"],
        ["Travis Ford", "Brad Underwood", "Sean Sutton", "Leonard Hamilton"],
        ["Paul Hansen", "Jim Killingsworth", "Guy Strong|Guy R. Strong", "Sam Aubrey"],
        ["Harold James", "George Rody|George E. Rody", "John Maulbetsch", "Jim Pixlee", "Earl Pritchard|Earl A. Pritchard", "John Griffith|John G. Griffith", "Paul Davis|Paul J. Davis", "William Schrieber"],
        ["Boyd Hill"]] },
  { id: "baylorhc", d: "medium", p: true, ok: true, g: "coaches-baylorhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Baylor men's basketball",
    t: [["Scott Drew", "Dave Bliss"],
        ["Harry Miller", "Gene Iba", "Darrel Johnson"],
        ["Jim Haller", "Carroll Dawson", "Bill Menefee", "Bill Henderson"],
        ["Ralph Wolf", "Van Sweet", "Frank Bridges", "Charles Mosley", "Norman Paine|Norman C. Paine", "Ralph Glaze", "Enoch Mills|Enoch J. Mills"],
        ["Luther Burleson"]] },
  { id: "isuhc", d: "medium", p: true, ok: true, g: "coaches-isuhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Iowa State men's basketball",
    t: [["T. J. Otzelberger|TJ Otzelberger|T.J. Otzelberger", "Fred Hoiberg", "Steve Prohm"],
        ["Johnny Orr", "Tim Floyd", "Larry Eustachy", "Greg McDermott"],
        ["Wayne Morgan", "Lynn Nance", "Ken Trickey", "Maury John", "Glen Anderson"],
        ["Bill Strannigan", "Clayton Sutherland", "Louis Menze", "Bill Chandler", "Maury Kent", "Punk Berryman", "H. H. Walters|HH Walters|H.H. Walters", "Homer Hubbard|Homer C. Hubbard", "Clyde Williams"],
        ["Gus Guydon"]] },
  { id: "ksuhc", d: "medium", p: true, ok: true, g: "coaches-ksuhc", c: "coach-history", conf: ["b12"], q: "Name a head coach of Kansas State men's basketball",
    t: [["Bruce Weber", "Frank Martin", "Jerome Tang", "Bob Huggins"],
        ["Jack Hartman", "Tex Winter", "Lon Kruger", "Dana Altman", "Casey Alexander"],
        ["Tom Asbury", "Jim Wooldridge", "Cotton Fitzsimmons", "Jack Gardner"],
        ["Fritz Knorr", "Cliff Rock", "Chili Cochrane", "Frank Root", "Charles Corsaut", "E. C. Curtiss|EC Curtiss|E.C. Curtiss", "E. A. Knoth|EA Knoth|E.A. Knoth", "Zora Clevenger", "Carl Merner|Carl J. Merner", "Guy Lowman", "Mike Ahearn"],
        ["Charles Melick|Charles W. Melick"]] },
  { id: "uvahc", d: "medium", p: true, ok: true, g: "coaches-uvahc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Virginia men's basketball",
    t: [["Tony Bennett", "Ryan Odom"],
        ["Terry Holland", "Jeff Jones", "Pete Gillen"],
        ["Dave Leitao", "Ron Sanchez", "Bill Gibson"],
        ["Billy McCann", "Evan Male", "Gus Tebell", "Henry Lannigan"],
        ["Roy Randall"]] },
  { id: "ncsthc", d: "medium", p: true, ok: true, g: "coaches-ncsthc", c: "coach-history", conf: ["acc"], q: "Name a head coach of NC State men's basketball",
    t: [["Jim Valvano", "Kevin Keatts", "Will Wade"],
        ["Everett Case", "Norm Sloan", "Herb Sendek", "Mark Gottfried", "Sidney Lowe"],
        ["Les Robinson", "Press Maravich", "Justin Gainey"],
        ["Leroy Jay", "Bob Warren", "R. R. Sermon|RR Sermon|R.R. Sermon", "Gus Tebell", "Richard Crozier", "Tal Stafford", "Harry Hartsell", "H. S. Tucker|HS Tucker|H.S. Tucker", "Jack Hegarty", "Chuck Sandborn"],
        ["Piggy Hargrove"]] },
  { id: "wakehc", d: "medium", p: true, ok: true, g: "coaches-wakehc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Wake Forest men's basketball",
    t: [["Steve Forbes", "Danny Manning", "Skip Prosser", "Dave Odom"],
        ["Jeff Bzdelik", "Dino Gaudio", "Carl Tacy", "Bones McKinney|Horace McKinney"],
        ["Bob Staak", "Jack McCloskey", "Jack Murdock", "Murray Greason"],
        ["Fred Emmerson", "Pat Miller", "James Baldwin|James A. Baldwin", "R. S. Hayes|RS Hayes|R.S. Hayes", "Hank Garrity", "Phil Utley", "James White|James L. White Jr.|James L. White", "Bill Holding", "Irving Carlyle", "E. T. MacDonnell|ET MacDonnell|E.T. MacDonnell"],
        ["J. R. Crozier|JR Crozier|J.R. Crozier"]] },
  { id: "clemsonhc", d: "medium", p: true, ok: true, g: "coaches-clemsonhc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Clemson men's basketball",
    t: [["Brad Brownell", "Rick Barnes", "Oliver Purnell"],
        ["Cliff Ellis", "Larry Shyatt", "Bill Foster", "Tates Locke"],
        ["Press Maravich", "Bobby Roberts", "Banks McFadden"],
        ["Rock Norman", "Joe Davis", "Josh Cody", "Tink Gillam", "Bud Saunders", "E. J. Stewart|EJ Stewart|E.J. Stewart", "Larry Conover", "Jiggs Donahue|Edward Donahue", "Country Morris", "Audley Ward|Audley H. Ward", "John Erwin|John W. Erwin"],
        ["Frank Dobson"]] },
  { id: "gthc", d: "medium", p: true, ok: true, g: "coaches-gthc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Georgia Tech men's basketball",
    t: [["Bobby Cremins", "Paul Hewitt", "Josh Pastner", "Damon Stoudamire"],
        ["Brian Gregory", "Scott Cross", "John Hyder", "Dwane Morrison"],
        ["Roy McArthur", "Dwight Keith", "Roy Mundorff", "John Heisman"],
        ["Harold Hansen", "Joe Bean", "William Alexander"],
        ["John Chapman"]] },
  { id: "pitthc", d: "medium", p: true, ok: true, g: "coaches-pitthc", c: "coach-history", conf: ["acc"], q: "Name a head coach of Pitt men's basketball",
    t: [["Jeff Capel", "Jamie Dixon", "Ben Howland"],
        ["Kevin Stallings", "Ralph Willard", "Paul Evans", "Roy Chipman"],
        ["Tim Grgurich", "Buzz Ridl|Charles Ridl", "Bob Timmons|Robert Timmons", "Doc Carlson|H.C. Carlson|Henry Carlson"],
        ["Andrew Kerr|Andy Kerr", "George Flint", "Dutch Wohlfarth|Walter Wohlfarth", "Harry Hough"],
        ["Benjamin Printz|Ben Printz"]] },
  // ── Batch 6 (Nov 18, 2026): conference champions + Maui. Sources: Wikipedia champion lists through 2025–26, checked Nov 2026.
  { id: "accreg", d: "easy", ok: true, g: "reg-acc", c: "conf-champs", conf: ["acc"], q: "Name a school that has won or shared an ACC men's basketball regular-season title",
    t: [["North Carolina|UNC|Carolina|Tar Heels", "Duke", "Virginia|UVA"],
        ["NC State|North Carolina State", "Maryland", "Wake Forest"],
        ["Miami|Miami (FL)", "Georgia Tech", "Florida State|FSU"],
        ["Clemson"],
        ["South Carolina"]] },
  { id: "acctourney_all", d: "easy", ok: true, g: "tourney-acc", c: "conf-champs", conf: ["acc"], q: "Name a school that has won the ACC men's basketball tournament",
    t: [["Duke", "North Carolina|UNC|Carolina|Tar Heels", "NC State|North Carolina State"],
        ["Virginia|UVA", "Maryland", "Wake Forest", "Georgia Tech"],
        ["Miami|Miami (FL)", "Florida State|FSU", "Notre Dame"],
        ["Virginia Tech|VT|Hokies"],
        ["South Carolina"]] },
  { id: "b1greg", d: "easy", ok: true, g: "reg-b1g", c: "conf-champs", conf: ["b1g"], q: "Name a school that has won or shared a Big Ten men's basketball regular-season title",
    t: [["Purdue", "Indiana|IU", "Michigan State|MSU|Sparty", "Michigan"],
        ["Ohio State|OSU", "Wisconsin", "Illinois"],
        ["Iowa", "Minnesota", "Maryland"],
        ["Northwestern"],
        ["Chicago|University of Chicago|UChicago"]] },
  { id: "secreg", d: "easy", ok: true, g: "reg-sec", c: "conf-champs", conf: ["sec"], q: "Name a school that has won or shared an SEC men's basketball regular-season title",
    t: [["Kentucky|UK", "Tennessee", "Alabama|Bama", "Florida|UF"],
        ["LSU", "Auburn", "Mississippi State|Miss State", "Arkansas"],
        ["Vanderbilt|Vandy", "Texas A&M|A&M", "South Carolina"],
        ["Georgia|UGA", "Georgia Tech"],
        ["Tulane"]] },
  { id: "sectourney_all", d: "easy", ok: true, g: "tourney-sec", c: "conf-champs", conf: ["sec"], q: "Name a school that has won the SEC men's basketball tournament",
    t: [["Kentucky|UK", "Alabama|Bama", "Tennessee"],
        ["Florida|UF", "Auburn", "Mississippi State|Miss State", "Arkansas"],
        ["Ole Miss|Mississippi", "Vanderbilt|Vandy", "Georgia|UGA"],
        ["LSU"],
        ["Georgia Tech"]] },
  { id: "bereg", d: "easy", ok: true, g: "reg-be", c: "conf-champs", conf: ["be"], q: "Name a school that has won or shared a Big East men's basketball regular-season title",
    t: [["UConn|Connecticut", "Villanova|Nova", "Georgetown", "Syracuse|Cuse"],
        ["St. John's|St Johns|Saint John's", "Marquette", "Pittsburgh|Pitt", "Seton Hall", "Creighton"],
        ["Louisville", "Providence", "Xavier", "Boston College|BC"],
        ["Notre Dame"],
        ["Miami|Miami (FL)"]] },
  { id: "betourney_all", d: "easy", ok: true, g: "tourney-be", c: "conf-champs", conf: ["be"], q: "Name a school that has won the Big East men's basketball tournament",
    t: [["Georgetown", "UConn|Connecticut", "Villanova|Nova"],
        ["St. John's|St Johns|Saint John's", "Syracuse|Cuse", "Louisville", "Seton Hall"],
        ["Providence", "Marquette", "Pittsburgh|Pitt"],
        ["Boston College|BC"],
        ["West Virginia|WVU"]] },
  // NOTE: Maui's 2026 edition is played late Nov 2026; add its champion if it's a new school.
  { id: "maui", d: "medium", ok: true, g: "maui", c: "school-tournament", q: "Name a school that has won the Maui Invitational",
    t: [["Duke", "North Carolina|UNC|Carolina", "Kansas|KU", "Arizona"],
        ["Syracuse|Cuse", "UConn|Connecticut", "Gonzaga|Zags", "Michigan", "Kentucky|UK", "UCLA"],
        ["Michigan State|MSU", "Villanova|Nova", "Indiana|IU", "Illinois", "Purdue", "Wisconsin", "Texas", "Notre Dame", "Auburn"],
        ["Iowa", "Missouri|Mizzou", "Vanderbilt|Vandy", "Providence", "Arizona State|ASU", "USC|Southern California"],
        ["Dayton"]] },
  // ── Batch 7 (Nov 21, 2026): PLAYER prompts — conference Players of the Year, national freshman and position awards.
  //    Sources: Wikipedia award pages, complete through 2025–26, checked Nov 2026.
  { id: "accpoy", added: "2026-11-22", d: "easy", p: true, ok: true, g: "poy-acc", c: "conf-poy", conf: ["acc"], q: "Name an ACC Player of the Year (men's basketball)",
    t: [["Michael Jordan|MJ", "Tim Duncan", "Zion Williamson|Zion", "Grant Hill", "Christian Laettner", "Cooper Flagg", "JJ Redick|J.J. Redick", "Ralph Sampson"],
        ["Tyler Hansbrough", "Shane Battier", "Elton Brand", "Len Bias", "Antawn Jamison", "David Thompson", "Danny Ferry", "Horace Grant", "Jahlil Okafor", "Marvin Bagley III|Marvin Bagley", "Cameron Boozer", "Malcolm Brogdon", "Ty Lawson", "Tre Jones", "Phil Ford", "Juan Dixon", "Billy Cunningham", "R. J. Davis|RJ Davis|R.J. Davis", "Joe Smith"],
        ["Justin Jackson", "Tyler Zeller", "T. J. Warren|TJ Warren|T.J. Warren", "Josh Howard", "Jared Dudley", "Greivis Vásquez|Greivis Vasquez", "Nolan Smith", "Rodney Rogers", "Dennis Scott", "Mitch Kupchak", "Mike Gminski", "Albert King", "Shane Larkin", "Joseph Forte", "Isaiah Wong", "Julius Hodge"],
        ["Dickie Hemric", "Ronnie Shavlik", "Lennie Rosenbluth", "Pete Brennan", "Lee Shaffer", "Len Chappell", "Art Heyman", "Jeff Mullins", "Steve Vacendak", "Larry Miller", "John Roche", "Charlie Davis", "Barry Parkhill", "Rod Griffin", "Rodney Monroe", "Chris Carrawell", "Erick Green", "Moses Wright", "Alondes Williams"],
        ["Lou Pucillo"]] },
  { id: "b1gpoy", added: "2026-11-22", d: "easy", p: true, ok: true, g: "poy-b1g", c: "conf-poy", conf: ["b1g"], q: "Name a Big Ten Player of the Year (men's basketball)",
    t: [["Zach Edey", "Draymond Green", "Glenn Robinson|Big Dog", "Evan Turner", "Trey Burke", "Frank Kaminsky"],
        ["Mateen Cleaves", "Calbert Cheaney", "Luka Garza", "Jim Jackson", "Glen Rice", "Scott Skiles", "Denzel Valentine", "Cassius Winston", "Devin Harris", "Nik Stauskas", "Morris Peterson", "Braden Smith", "Caleb Swanigan", "Keita Bates-Diop"],
        ["Dee Brown", "Johnny Davis", "Kalin Lucas", "JaJuan Johnson", "Jared Jeffries", "Alando Tucker", "D. J. White|DJ White|D.J. White", "Roy Tarpley", "Shawn Respert", "Frank Williams", "Yaxel Lendeborg", "Scoonie Penn", "A. J. Guyton|AJ Guyton|A.J. Guyton"],
        ["Dennis Hopson", "Gary Grant", "Jay Edwards", "Brian Evans", "Bobby Jackson", "Brian Cook", "Terence Dials"],
        ["Steve Scheffler"]] },
  { id: "bepoy", added: "2026-11-22", d: "easy", p: true, ok: true, g: "poy-be", c: "conf-poy", conf: ["be"], q: "Name a Big East Player of the Year (men's basketball)",
    t: [["Patrick Ewing", "Chris Mullin", "Alonzo Mourning", "Ray Allen", "Jalen Brunson", "Doug McDermott"],
        ["Derrick Coleman", "Richard Hamilton|Rip Hamilton", "Emeka Okafor", "Kerry Kittles", "Caron Butler", "Josh Hart", "Otto Porter|Otto Porter Jr.", "Kris Dunn", "Jae Crowder", "Jeff Green", "Hasheem Thabeet", "Markus Howard", "Collin Gillespie", "Tyler Kolek", "Walter Berry", "Billy Owens", "Randy Foye", "Troy Murphy"],
        ["Hakim Warrick", "Wesley Johnson", "Luke Harangody", "DeJuan Blair", "Ben Hansbrough", "Myles Powell", "Donyell Marshall", "Reggie Williams", "Ryan Arcidiacono", "Devin Carter", "Jeremiah Robinson-Earl", "Sandro Mamukelashvili", "Zuby Ejiofor", "RJ Luis Jr.|RJ Luis|R.J. Luis", "Terry Dehere", "Troy Bell"],
        ["John Duren", "John Bagley", "Charles Smith|Charles D. Smith|Charles E. Smith", "Pat Garrity", "Tim James", "Brandin Knight"],
        ["Dan Callandrillo"]] },
  { id: "b12poy", added: "2026-11-22", d: "easy", p: true, ok: true, g: "poy-b12", c: "conf-poy", conf: ["b12"], q: "Name a Big 12 Player of the Year (men's basketball)",
    t: [["Kevin Durant|KD", "Blake Griffin", "Cade Cunningham", "Marcus Smart", "Buddy Hield"],
        ["Michael Beasley", "Frank Mason III|Frank Mason", "Devonte' Graham|Devonte Graham", "Ochai Agbaji", "Marcus Morris", "Thomas Robinson", "Jarrett Culver", "Drew Gooden", "Nick Collison", "P. J. Tucker|PJ Tucker|P.J. Tucker", "Tony Allen", "Jalen Wilson", "Raef LaFrentz"],
        ["Jamal Shead", "Udoka Azubuike", "Wayne Simien", "James Anderson", "JT Toppin|J.T. Toppin", "Jaden Bradley"],
        ["Melvin Ejim", "Marcus Fizer", "Jamaal Tinsley"],
        ["Venson Hamilton"]] },
  { id: "pac12poy", added: "2026-11-22", d: "easy", p: true, ok: true, g: "poy-pac12", c: "conf-poy", q: "Name a Pac-12 (or Pac-10) Player of the Year (men's basketball)",
    t: [["James Harden", "Kevin Love", "Jason Kidd", "Gary Payton", "Evan Mobley", "Deandre Ayton"],
        ["Mike Bibby", "Jason Terry", "Brandon Roy", "Shareef Abdur-Rahim", "Sean Elliott", "Damon Stoudamire", "Ed O'Bannon", "Arron Afflalo", "Payton Pritchard", "Jaime Jaquez Jr.|Jaime Jaquez", "A. C. Green|AC Green|A.C. Green", "Marques Johnson", "Bennedict Mathurin", "Caleb Love", "Terrell Brandon", "Dillon Brooks", "Jakob Pöltl|Jakob Poeltl|Jakob Poltl", "Derrick Williams"],
        ["Luke Ridnour", "Josh Childress", "Eddie House", "Allen Crabbe", "Ike Diogu", "Jaylen Nowell", "Harold Miner", "Chris Mills", "David Greenwood", "Nick Johnson", "Joe Young", "Jorge Gutiérrez|Jorge Gutierrez", "Sam Clancy"],
        ["Ron Lee", "Don Collins", "Steve Johnson", "Lester Conner", "Kenny Fields", "Christian Welp", "José Ortiz|Jose Ortiz", "Ed Gray", "Sean Lampley", "Jerome Randle"],
        ["Wayne Carlander"]] },
  { id: "wccpoy", added: "2026-11-22", d: "medium", p: true, ok: true, g: "poy-wcc", c: "conf-poy", conf: ["mid"], q: "Name a West Coast Conference Player of the Year (men's basketball)",
    t: [["Bill Russell", "John Stockton", "Steve Nash", "Adam Morrison", "Rui Hachimura", "Drew Timme"],
        ["Kelly Olynyk", "Corey Kispert", "Matthew Dellavedova", "Hank Gathers", "Bo Kimble", "Bill Cartwright", "Doug Christie", "Kurt Rambis", "Jock Landale", "Nigel Williams-Goss", "Brandin Podziemski", "Graham Ike", "Ronny Turiaf", "Dan Dickau"],
        ["Kevin Pangos", "Filip Petrušev|Filip Petrusev", "Tyler Haws", "Kyle Collinsworth", "Augustas Marčiulionis|Augustas Marciulionis", "Quintin Dailey", "Rick Adelman", "Tom Meschery", "Jeremy Pargo", "Blake Stepp", "Casey Calvary", "Mickey McConnell", "Ricky Sobers", "Derek Raivio", "Matt Bouldin"],
        ["Ken Sears", "Mike Farmer", "Leroy Wright", "LaRoy Doss", "Jerry Grote", "Steve Gray", "Ollie Johnson", "Keith Swagerty", "Dennis Awtrey", "John Gianelli", "Mike Stewart", "Bird Averitt", "Frank Oleynick", "Marcos Leite", "Orlando Phillips", "Dane Suttle", "Dwayne Polee", "Scott Thompson", "Levy Middlebrooks", "Dana Jones", "Jeff Brown", "Marlon Garnett", "Bakari Hendrix", "Eric Schraeder", "Kenyon Jones", "Sean Denison", "John Bryant"],
        ["Harry Dinnel"]] },
  { id: "a10poy", added: "2026-11-22", d: "medium", p: true, ok: true, g: "poy-a10", c: "conf-poy", conf: ["mid"], q: "Name an Atlantic 10 Player of the Year (men's basketball)",
    t: [["Marcus Camby", "David West", "Jameer Nelson", "Obi Toppin", "Eddie Jones"],
        ["Aaron McKie", "Cuttino Mobley", "Bones Hyland|Nah'Shon Hyland", "DeAndre' Bembry|DeAndre Bembry", "Norm Nixon", "Lou Roe", "Mark Macon", "Tim Perry", "Andrew Nicholson", "DaRon Holmes II|DaRon Holmes", "Kevin Anderson", "Khalif Wyatt", "Ace Baldwin Jr.|Ace Baldwin"],
        ["Pepe Sánchez|Pepe Sanchez", "Roy Hinson", "Terence Stansbury", "Tu Holloway", "Jón Axel Guðmundsson|Jon Axel Gudmundsson", "Stéphane Lasme|Stephane Lasme", "Gary Forbes", "Shawnta Rogers", "Marc Jackson", "Harper Williams", "Jordair Jett", "Robbie Avila", "Max Shulga", "Jordan King"],
        ["James Bailey", "Earl Belcher", "Greg Jones", "Granger Hall", "Maurice Martin", "Nate Blackwell", "Kenny Green", "Keith Hughes", "Pat Carroll", "Steven Smith", "Ahmad Nivins", "Tyler Kalinoski", "T. J. Cline|TJ Cline|T.J. Cline", "Jaylen Adams", "Peyton Aldridge"],
        ["Luka Brajkovic"]] },
  { id: "mwcpoy", added: "2026-11-22", d: "medium", p: true, ok: true, g: "poy-mwc", c: "conf-poy", conf: ["mid"], q: "Name a Mountain West Player of the Year (men's basketball)",
    t: [["Jimmer Fredette|Jimmer", "Andrew Bogut", "Caleb Martin", "Malachi Flynn"],
        ["Jamaal Franklin", "Xavier Thames", "Sam Merrill", "Great Osobor", "Donovan Dent", "David Roddy", "Rafael Araújo|Rafael Araujo", "J. R. Giddens|JR Giddens|J.R. Giddens", "Matt Mitchell"],
        ["Brandon Heath", "Kendall Williams", "Derrick Marks", "Mason Falslev", "Omari Moore", "Alex Jensen", "Darington Hobson", "Lee Cummard", "Luke Nevill", "Gian Clavell", "Marvelle Harris"],
        ["Mekeli Wesley", "Britton Johnsen", "Ruben Douglas", "Keena Young"],
        ["Nick Welch"]] },
  { id: "frosh", added: "2026-11-22", d: "easy", p: true, ok: true, g: "frosh-usbwa", c: "player-award", q: "Name a USBWA National Freshman of the Year (men's basketball)",
    t: [["Kevin Durant|KD", "Anthony Davis", "Zion Williamson|Zion", "Carmelo Anthony", "Cooper Flagg", "Trae Young", "Chris Webber", "Jason Kidd"],
        ["John Wall", "Ben Simmons", "Lonzo Ball", "Cade Cunningham", "Michael Beasley", "Jabari Parker", "Jahlil Okafor", "Marcus Smart", "Cameron Boozer", "Reed Sheppard", "Brandon Miller", "Jabari Smith|Jabari Smith Jr.", "Tyreke Evans", "Luol Deng", "Kenny Anderson", "Chris Jackson|Mahmoud Abdul-Rauf"],
        ["Tyler Hansbrough", "Marvin Williams", "Jared Sullinger", "Larry Hughes", "Quentin Richardson", "Joe Smith", "T. J. Ford|TJ Ford|T.J. Ford", "Eddie Griffin", "Vernon Carey Jr.|Vernon Carey"],
        ["Rodney Rogers"],
        ["Jason Gardner"]] },
  { id: "westaward", added: "2026-11-22", d: "medium", p: true, ok: true, g: "award-west", c: "pos-award", q: "Name a winner of the Jerry West Award (top college shooting guard)",
    t: [["RJ Barrett|R.J. Barrett", "D'Angelo Russell", "Buddy Hield", "Malik Monk"],
        ["Carsen Edwards", "Myles Powell", "Marcus Sasser", "R. J. Davis|RJ Davis|R.J. Davis", "Johnny Davis"],
        ["Chaz Lanier"],
        ["Chris Duarte"],
        ["Keaton Wagler"]] },
  { id: "ervingaward", added: "2026-11-22", d: "medium", p: true, ok: true, g: "award-erving", c: "pos-award", q: "Name a winner of the Julius Erving Award (top college small forward)",
    t: [["Cooper Flagg", "Mikal Bridges", "Josh Hart", "AJ Dybantsa|A.J. Dybantsa"],
        ["Rui Hachimura", "Denzel Valentine", "Stanley Johnson", "Saddiq Bey", "Dalton Knecht"],
        ["Jalen Wilson"],
        ["Corey Kispert"],
        ["Wendell Moore Jr.|Wendell Moore"]] },
  { id: "maloneaward", added: "2026-11-22", d: "medium", p: true, ok: true, g: "award-malone", c: "pos-award", q: "Name a winner of the Karl Malone Award (top college power forward)",
    t: [["Zion Williamson|Zion", "Deandre Ayton", "Cameron Boozer", "Montrezl Harrell"],
        ["Obi Toppin", "Drew Timme", "Keegan Murray", "Trayce Jackson-Davis", "Johni Broome"],
        ["Jaedon LeDee"],
        ["Georges Niang"],
        ["Johnathan Motley"]] },
  { id: "kareemaward", added: "2026-11-22", d: "medium", p: true, ok: true, g: "award-kareem", c: "pos-award", q: "Name a winner of the Kareem Abdul-Jabbar Award (top college center)",
    t: [["Zach Edey", "Frank Kaminsky", "Luka Garza", "Oscar Tshiebwe"],
        ["Jakob Pöltl|Jakob Poeltl|Jakob Poltl", "Ryan Kalkbrenner", "Zuby Ejiofor"],
        ["Przemek Karnowski"],
        ["Ethan Happ"],
        ["Ángel Delgado|Angel Delgado"]] },
  // ── Batch 8 (Dec 1, 2026): STAT prompts — Division I season leaders and 3,000-point scorers.
  //    Sources: Wikipedia NCAA D-I season-leader and career-scoring lists, complete through 2025–26, checked Dec 2026.
  { id: "scorelead", added: "2026-12-02", d: "easy", p: true, ok: true, g: "stat-scorelead", c: "stat-leader", q: "Name a player who led Division I men's basketball in scoring for a season",
    t: [["Pete Maravich|Pistol Pete", "Stephen Curry|Steph Curry", "Oscar Robertson", "Trae Young", "Jimmer Fredette|Jimmer", "Zach Edey", "Rick Barry", "George Mikan", "Doug McDermott", "Glenn Robinson|Big Dog", "Adam Morrison", "AJ Dybantsa|A.J. Dybantsa"],
        ["Hank Gathers", "Bo Kimble", "Xavier McDaniel", "Hersey Hawkins", "Kurt Thomas", "Courtney Alexander", "Paul Arizin", "Clyde Lovellette", "Hank Luisetti", "Markus Howard", "Antoine Davis", "Max Abmas", "Chris Clemons", "Erick Green", "Frank Selvy", "Jimmy Walker"],
        ["Harry Kelly", "Freeman Williams", "Keydren Clark", "Reggie Williams", "Bird Averitt", "Bo Lamar", "Johnny Neumann", "Dave Schellhase", "Bill McGill|Billy McGill", "Darrell Floyd", "Aubrey Coleman", "Ruben Douglas", "Eric Dixon", "Peter Kiss", "Tyler Harvey", "Marcus Keene", "Kevin Bradshaw", "Charles Jones", "Marshall Rogers", "Howie Komives|Howard Komives", "Nick Werkman", "Frank Burgess", "Ernie Calverley", "Tony Lavelli"],
        ["Chet Jaworski", "Stan Modzelewski", "George Senesky", "Jim Lacy", "Murray Wier", "Bill Mlkvy", "Grady Wallace", "Larry Fogle", "Bob McCurdy", "Lawrence Butler", "Tony Murphy", "Zam Fredrick", "Joe Jakubick", "Terrance Bailey", "Kevin Houston", "Brett Roberts", "Greg Guy", "Kevin Granger", "Alvin Young", "Jason Conley", "Reggie Hamilton", "James Daniel III|James Daniel"],
        ["Ronnie McCollum"]] },
  { id: "reblead", added: "2026-12-02", d: "medium", p: true, ok: true, g: "stat-reblead", c: "stat-leader", q: "Name a player who led Division I men's basketball in rebounding for a season",
    t: [["Shaquille O'Neal|Shaq", "Tim Duncan", "David Robinson", "Hakeem Olajuwon|Akeem Olajuwon", "Elgin Baylor", "Blake Griffin", "Jerry Lucas", "Michael Beasley", "Kenneth Faried"],
        ["Robert Parish", "Artis Gilmore", "Spencer Haywood", "Paul Silas", "Paul Millsap", "Oscar Tshiebwe", "Hank Gathers", "Xavier McDaniel", "Kurt Thomas", "Marvin Barnes", "Popeye Jones", "LaSalle Thompson", "Kermit Washington", "Ángel Delgado|Angel Delgado", "Jerome Lane"],
        ["Alan Williams", "Enrique Freeman", "Fardaws Aimaq", "Hannes Steinbach", "Anthony Bonner", "Devontae Cacok", "Jerome Lambert", "Larry Smith", "Ernie Beck", "Neal Walk", "Kevin Marfo", "Nico Carvacho", "Brandon Hunter", "Warren Kidd", "Egidijus Mockevičius|Egidijus Mockevicius", "Carson Towt", "O. D. Anosike|OD Anosike|O.D. Anosike", "Charlie Slack", "Joe Holup"],
        ["Bill Hannon", "Ed Conlin", "Art Quimby", "Boo Ellis", "Leroy Wright", "Bob Pelkington", "Toby Kimball", "Jim Ware", "Dick Cunningham", "John Irving", "Sam Pellom", "Glenn Mosley", "Ken Williams", "Monti Davis", "Darryl Watson", "Kenny Miller", "Marcus Mann", "Ryan Perryman", "Ian McGinnis", "Darren Phillip", "Chris Marcus", "Jeremy Bishop", "Rashad Jones-Jennings"],
        ["Artsiom Parakhouski"]] },
  { id: "astlead", added: "2026-12-02", d: "medium", p: true, ok: true, g: "stat-astlead", c: "stat-leader", q: "Name a player who led Division I men's basketball in assists for a season",
    t: [["Jason Kidd", "Trae Young", "Lonzo Ball", "Ja Morant", "Mark Jackson", "Avery Johnson"],
        ["Tyler Kolek", "T. J. Ford|TJ Ford|T.J. Ford", "Ryan Nembhard", "Kay Felder", "Jeremy Fears Jr.|Jeremy Fears", "Doug Gottlieb", "Jason Richards", "Chris Corchiani", "Yuri Collins"],
        ["Mark Dickel", "Scott Machado", "Jason Brickman", "Jared Jordan", "Aaron Johnson", "Ronald Moore", "Johnathon Jones", "Jalan West", "Kameron Langley", "Jalen Moore", "Ahlon Lewis", "Nelson Haggerty", "Raimonds Miglinieks", "Sam Crawford"],
        ["Bill Walker", "Tom O'Toole", "Craig Lathen", "Robbie Weingard", "Glenn Williams", "Todd Lehmann", "Van Usher", "Kenneth Mitchell", "Markus Carr", "Martell Bailey", "Greg Davis", "Damitrius Coleman"],
        ["Will Funn"]] },
  { id: "blklead", added: "2026-12-02", d: "medium", p: true, ok: true, g: "stat-blklead", c: "stat-leader", q: "Name a player who led Division I men's basketball in blocked shots for a season",
    t: [["Shaquille O'Neal|Shaq", "David Robinson", "Alonzo Mourning", "Anthony Davis", "Emeka Okafor"],
        ["Shawn Bradley", "Hassan Whiteside", "Theo Ratliff", "Adonal Foyle", "Jarvis Varnado", "Jordan Mickey", "Chris Obekpa"],
        ["Kenny Green", "Ken Johnson", "Jerome James", "Keith Closs", "Jordan Bachynski", "Deng Gai", "Jamarion Sharp", "Kyle Evans", "Tarvis Williams", "Vashil Fernandez", "Shawn James"],
        ["Rodney Blake", "Grady Livingston", "Wojciech Myrda", "Anwar Ferguson", "Mickell Gladness", "William Mosley", "Liam Thomas", "Ajdin Penava", "Brandon Gilbeck", "Osasumwen Osaghae", "KC Ndefo", "Isaiah Cozart"],
        ["Obinna Anochili-Killen"]] },
  { id: "pts3000", added: "2026-12-02", d: "medium", p: true, ok: true, g: "stat-3000", c: "stat-career", q: "Name a player who scored 3,000+ career points in Division I men's basketball",
    t: [["Pete Maravich|Pistol Pete", "Doug McDermott"],
        ["Antoine Davis", "Hersey Hawkins", "Lionel Simmons", "Chris Clemons", "Max Abmas"],
        ["Freeman Williams", "Keydren Clark", "Mike Daum"],
        ["Harry Kelly"],
        ["Alphonso Ford"]] },
  // ── Batch 9 (Dec 7, 2026): STAT prompts — season steals leaders and all-time D-I career top-25 lists.
  //    Sources: Wikipedia NCAA D-I season/career leader lists (through 2025–26), checked Dec 2026.
  { id: "stllead", added: "2026-12-08", d: "medium", p: true, ok: true, g: "stat-stllead", c: "stat-leader", q: "Name a player who led Division I men's basketball in steals for a season (since 1985–86)",
    t: [["Jason Kidd", "Matisse Thybulle", "Bonzi Wells"],
        ["Jacob Gilyard", "Brianté Weber|Briante Weber", "Shawnta Rogers", "Van Usher", "Fuquan Edwin", "Marques Green"],
        ["Kellen Tynes", "Jay Threatt", "Greedy Daniels", "Obie Trotter", "Travis Holmes", "Chavis Holmes", "Joseph Chartouny", "Ehab Amin", "Javontae Campbell", "Arturo Dean"],
        ["Darron Brittman", "Tony Fairley", "Aldwin Ware", "Ronn McMahon", "Victor Snipes", "Shawn Griggs", "Roderick Anderson", "Pointer Williams", "Joel Hoover", "Carl Williams", "Desmond Cambridge", "Alexis McMillan", "Tim Smith", "Devin Gibson", "Anthony Nelson", "Duke Mondy", "Corey Walden", "Tra-Deon Hollins", "Nendah Tarke"],
        ["Kenny Robertson"]] },
  { id: "careerpts", added: "2026-12-08", d: "easy", p: true, ok: true, g: "career-pts", c: "career-top25", q: "Name a top-25 all-time scorer in Division I men's basketball history (career points, through 2025–26)",
    t: [["Pete Maravich|Pistol Pete", "Larry Bird", "Oscar Robertson", "JJ Redick|J.J. Redick", "Tyler Hansbrough", "Doug McDermott"],
        ["Danny Manning", "Elvin Hayes", "Caleb Love", "Hunter Dickinson", "Mark Sears", "Allan Houston", "Antoine Davis", "Max Abmas"],
        ["Chris Clemons", "Lionel Simmons", "Hersey Hawkins", "Mike Daum", "Otis Birdsong", "Keydren Clark"],
        ["Freeman Williams", "Harry Kelly", "Alfredrick Hughes", "Kevin Bradshaw"],
        ["Alphonso Ford"]] },
  { id: "careerreb", added: "2026-12-08", d: "medium", p: true, ok: true, g: "career-reb", c: "career-top25", q: "Name a top-25 all-time rebounder in Division I men's basketball history (career rebounds)",
    t: [["Tim Duncan", "Bill Russell", "Elgin Baylor", "Robert Parish", "Armando Bacot", "Wes Unseld"],
        ["Elvin Hayes", "Paul Silas", "Kenneth Faried", "Johni Broome", "Derrick Coleman", "Dave DeBusschere", "Tom Gola", "Norchad Omier"],
        ["Marvin Barnes", "Dickie Hemric", "Joe Holup", "Charlie Slack", "Ed Conlin", "Ernie Beck"],
        ["Art Quimby", "Jerry Harper", "Jeff Cohen", "Steve Hamilton", "Charlie Tyra"],
        ["Ronnie Shavlik"]] },
  { id: "careerast", added: "2026-12-08", d: "medium", p: true, ok: true, g: "career-ast", c: "career-top25", q: "Name a top-25 all-time assists leader in Division I men's basketball history (career assists)",
    t: [["Bobby Hurley", "Gary Payton", "Braden Smith", "Steve Blake", "Cassius Winston", "Sherman Douglas"],
        ["Ed Cota", "Chris Corchiani", "Aaron Miles", "Greg Anthony", "Ryan Nembhard", "Doug Gottlieb"],
        ["Jason Brickman", "Scott Machado", "Yuri Collins", "D. J. Cooper|DJ Cooper|D.J. Cooper", "Kameron Langley", "Tony Miller", "Keith Jennings"],
        ["Orlando Smart", "Andre LaFleur", "Chico Fletcher", "Jim Les", "Frank Smith"],
        ["Taurence Chisholm"]] },
  { id: "careerblk", added: "2026-12-08", d: "medium", p: true, ok: true, g: "career-blk", c: "career-top25", q: "Name a top-25 all-time shot blocker in Division I men's basketball history (career blocks)",
    t: [["Tim Duncan", "Shaquille O'Neal|Shaq", "Alonzo Mourning", "Emeka Okafor", "Hasheem Thabeet"],
        ["Jarvis Varnado", "Shelden Williams", "Theo Ratliff", "Johni Broome", "Ryan Kalkbrenner", "Adonal Foyle", "Etan Thomas"],
        ["Ken Johnson", "Calvin Booth", "Alvin Jones", "Jim McIlvaine", "Stephane Lasme", "Wojciech Myrda", "Deng Gai"],
        ["William Mosley", "Tarvis Williams", "Shawn James", "Lorenzo Coleman", "Rodney Blake", "Kevin Roberson"],
        ["Mickell Gladness"]] },
  { id: "careerstl", added: "2026-12-08", d: "medium", p: true, ok: true, g: "career-stl", c: "career-top25", q: "Name a top-25 all-time steals leader in Division I men's basketball history (career steals)",
    t: [["Aaron Craft", "Juan Dixon", "Matisse Thybulle", "Jevon Carter", "Greg Anthony"],
        ["Jacob Gilyard", "Brianté Weber|Briante Weber", "Eric Murdock", "Johnny Rhodes", "Jason Hart", "Ace Baldwin Jr.|Ace Baldwin", "Bonzi Wells"],
        ["John Linehan", "Pepe Sánchez|Pepe Sanchez", "Cookie Belcher", "Kevin Braswell", "Devan Downey", "Keith Jennings"],
        ["Obie Trotter", "Laquincy Rideau", "Gerald Walker", "Michael Anderson", "Kenny Robertson", "Desmond Cambridge"],
        ["Quan Jackson"]] },
  { id: "career3pm", added: "2026-12-08", d: "easy", p: true, ok: true, g: "career-3pm", c: "career-top25", q: "Name a top-25 all-time 3-point maker in Division I men's basketball history (career 3s made)",
    t: [["Stephen Curry|Steph Curry", "JJ Redick|J.J. Redick", "Jordan Bohannon", "Markus Howard", "Chris Lofton", "Fletcher Magee"],
        ["Antoine Davis", "Max Abmas", "Darius McGhee", "Travis Bader", "Nijel Pack", "Curtis Staples", "Chris Clemons"],
        ["Cameron Tyson", "Kamdyn Curfman", "Keydren Clark", "Gibson Jimerson", "Umoja Gibson", "Tyler Hall"],
        ["David Holston", "Damon Lynn", "Kevin Foster", "Chase Johnston", "Akeem Richmond"],
        ["Jack Leasure"]] }
];
