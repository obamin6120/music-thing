const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


audio.src = "music.mp3";

let audioCtx; // lets us interact with the browser's audio
let analyzer; // the audio analyzer!
let data; // frequency data

audio.onplay = () => { // upon playing the song
    if (!audioCtx) { // make sure everything is only initialized once
        audioCtx = new AudioContext(); // if the browser-audio connection doesn't exist, create it!

        const source = audioCtx.createMediaElementSource(audio); // audio source
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer); // connect analyzer to the audio 
        analyzer.connect(audioCtx.destination); // send to your speakers

        analyzer.fftSize = 1024; // scary fast fourier transform, the math that lets this happen
        analyzer.smoothingTimeConstant = .75;
        data = new Uint8Array(analyzer.frequencyBinCount); // array of frequencies!

        console.log(data);
    }

    audioCtx.resume();

    draw();
    ctx.fillStyle = "purple"; // start the visualizer loop


};
let glow = 0;
let hit = 0;

function draw() { // define a function called 'draw'
   analyzer.getByteFrequencyData(data);
    let bass = data[2];

    hit = bass > 254 ? 0.8 : hit * 0.9;
    glow += (hit - glow) * 0.9;
    document.getElementById("wave").style.opacity = glow;

    ctx.clearRect(0, 0, canvas.width, canvas.height); // clear any other rectangles

    const barWidth = canvas.width / data.length; // define a bar width

    for (let i = 0; i < data.length; i++) { // loop through all frequencies in our data
        const height = (data[i] / 255) * canvas.height;
ctx.fillStyle = `hsl(${i / data.length * 360 + 5}, 80%, 60%)`;

        ctx.fillRect(
            i * barWidth,
            canvas.height - height,
            barWidth - 0,
            height
        ); // create one bar!
    }
    requestAnimationFrame(draw); // keep the loop going
}
