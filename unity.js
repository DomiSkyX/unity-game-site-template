const fullscreenBtn = document.getElementById("fullscreenBtn");

const canvas = document.getElementById("unity-canvas");

canvas.style.width = "100%";
canvas.style.height = "100%";

const progressBar =
    document.getElementById("unity-progress-bar-full");

const loadingText =
    document.getElementById("loading-percent");

function unityShowBanner(message, type) {

    const warning =
        document.getElementById("unity-warning");

    const div =
        document.createElement("div");

    div.innerHTML = message;

    div.style.padding = "12px 18px";
    div.style.borderRadius = "12px";
    div.style.marginBottom = "10px";
    div.style.fontWeight = "600";

    if (type === "error") {

        div.style.background = "#ff4b4b";
        div.style.color = "white";

    } else {

        div.style.background = "#ffd54a";
        div.style.color = "black";

        setTimeout(() => {

            div.remove();

        }, 5000);

    }

    warning.appendChild(div);

}

const config = {

    arguments: [],

    dataUrl: "Build/MMO.data",

    frameworkUrl: "Build/MMO.framework.js",

    codeUrl: "Build/MMO.wasm",

    streamingAssetsUrl: "StreamingAssets",

    companyName: "DefaultCompany",

    productName: "MMO",

    productVersion: "0.1.0",

    showBanner: unityShowBanner

};

if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {

    const meta = document.createElement("meta");

    meta.name = "viewport";

    meta.content =
        "width=device-width,height=device-height,initial-scale=1,user-scalable=no";

    document.head.appendChild(meta);

    config.devicePixelRatio = 1;

}

document.getElementById("unity-loading-bar").style.display = "flex";

const loader = document.createElement("script");

loader.src = "Build/MMO.loader.js";

loader.onload = () => {

    createUnityInstance(

        canvas,

        config,

        progress => {

            progress *= 100;

            progressBar.style.width = progress + "%";

            loadingText.textContent =
                Math.round(progress) + "%";

        }

    ).then(instance => {

        window.unityInstance = instance;

        const loadingBar = document.getElementById("unity-loading-bar");

        loadingBar.style.opacity = "0";

        setTimeout(() => {

            loadingBar.remove();

        }, 500);

    }).catch(error => {

        console.error(error);

        unityShowBanner(error, "error");

    });

};

document.body.appendChild(loader);

fullscreenBtn.onclick = () => {

    if (!window.unityInstance)
        return;

    try {

        window.unityInstance.SetFullscreen(1);

    }
    catch (e) {

        console.error(e);

    }

};