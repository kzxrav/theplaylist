window.STORY_TRACKS = [
 {title:'Love Story', dedication:'The Beginning', artist:'Taylor Swift'},
 {title:'Enchanted', dedication:'Meeting You', artist:'Taylor Swift'},
 {title:'Style', dedication:'Your personality', artist:'Taylor Swift'},
 {title:'Raabta', dedication:'Our connection', artist:'Pritam, Arijit Singh'},
 {title:'Lover', dedication:'The little moments', artist:'Taylor Swift'},
 {title:'Yes or No', dedication:'JK', artist:'Jung Kook'},
 {title:'Standing Next to You', dedication:'Always by your side', artist:'Jung Kook'},
 {title:'Sweet Nothing', dedication:'Finding comfort in each other', artist:'Taylor Swift'},
 {title:'Daylight', dedication:'What you mean to me', artist:'Taylor Swift'},
 {title:'Teeth', dedication:'The beautiful chaos of us', artist:'5 Seconds of Summer'}
].map((t,i)=>({...t, art:`assets/track-${i+1}.webp`, src:`audio/${String(i+1).padStart(2,'0')}.mp3`, duration:[236.565, 352.235, 243.017, 232.411, 238.237, 147.644, 226.168, 192.366, 289.646, 218.671][i]}));
