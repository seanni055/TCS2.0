// Room Data
const roomsData = [
    {
        id: 'main-hall',
        name: 'Rumah Ibu',
        description: 'The central gathering space of the house, featuring intricate wood carvings and historical artifacts used for formal receptions.',
        image: 'https://placehold.co/600x400/4A3728/D4AF37?text=Rumah+Ibu',
        artifacts: [
            { name: 'Ruang Tamu', model: 'ruang-tamu.gltf' },
            { name: 'Tepak Sirih', model: 'tepak-sirih.gltf' },
            { name: 'Tekat', model: 'tekat.gltf' },
            { name: 'Permainan Traditional', model: 'permainan-traditional.gltf' },
            { name: 'Wau', model: 'wau.gltf' },
            { name: 'Queen Elizabeth II\'s Coronation China', model: 'coronation-china.gltf' },
            { name: 'Sam Fong Powder', model: 'sam-fong-powder.gltf' },
            { name: 'Bed 1', model: 'bed-1.gltf' },
            { name: 'Bed 2', model: 'bed-2.gltf' },
            { name: 'Bunga Rampai', model: 'bunga-rampai.gltf' },
        ]
    },
    {
        id: 'kitchen',
        name: 'Kitchen',
        description: 'A traditional kitchen area showcasing heritage cookware, clay pots, and the layout of a classic Malay culinary space.',
        image: 'https://placehold.co/600x400/2E4631/FAF9F6?text=Kitchen',
        artifacts: [
            { name: 'Coconut Grater', model: 'coconut-grater.gltf' },
            { name: 'Kacip', model: 'kacip.gltf' },
            { name: 'Millstone', model: 'millstone.gltf' },
            { name: 'Pestle and Mortar', model: 'pestle-mortar.gltf' }
        ]
    },
    {
        id: 'sleeping-area',
        name: 'Rumah Tengah',
        description: 'The central part of a house, often where family members gather.',
        image: 'https://placehold.co/600x400/6F5643/FAF9F6?text=Rumah+Tengah',
        artifacts: [
            { name: 'Charcoal iron', model: 'charcoal-iron.gltf' },
            { name: 'Clay', model: 'clay.gltf' },
            { name: 'Congkak', model: 'congkak.gltf' },
            { name: 'Batu Seremban', model: 'batu-seremban.gltf' },
            { name: 'Labu sayong', model: 'labu-sayong.gltf' },
            { name: 'Kendi', model: 'kendi.gltf' },
            { name: 'Sarong', model: 'sarong.gltf' },
            { name: 'Tin mining', model: 'tin-mining.gltf' },
            { name: 'Carvings', model: 'carvings.gltf' }
        ]
    },
    {
        id: 'veranda',
        name: 'Balai',
        description: 'A large, open space or hall used for meetings or social gatherings.',
        image: 'https://placehold.co/600x400/D4AF37/4A3728?text=Balai',
        artifacts: [
            { name: 'Telephone', model: 'telephone.gltf' },
            { name: 'Vintage Camera', model: 'vintage-camera.gltf' },
            { name: 'Cert', model: 'cert.gltf' }
        ]
    }
];

// Image mapping for all room artifacts
const artifactImages = {
    // Rumah Ibu artifacts
    'ruang-tamu.gltf': 'rumah_penghulu_images/Rumah Ibu/ruang_tamu.png',
    'tepak-sirih.gltf': 'rumah_penghulu_images/Rumah Ibu/tepak_sirih.png',
    'tekat.gltf': 'rumah_penghulu_images/Rumah Ibu/tekat.png',
    'permainan-traditional.gltf': 'rumah_penghulu_images/Rumah Ibu/permainan_traditional.png',
    'wau.gltf': 'rumah_penghulu_images/Rumah Ibu/wau.png',
    'coronation-china.gltf': 'rumah_penghulu_images/Rumah Ibu/queen_elizabeth_china.png',
    'sam-fong-powder.gltf': 'rumah_penghulu_images/Rumah Ibu/sam_fong_powder.png',
    'bed-1.gltf': 'rumah_penghulu_images/Rumah Ibu/bed_red.png',
    'bed-2.gltf': 'rumah_penghulu_images/Rumah Ibu/bed_white.png',
    'bunga-rampai.gltf': 'rumah_penghulu_images/Rumah Ibu/bunga_rampai.png',
    // Kitchen (Dapur) artifacts
    'coconut-grater.gltf': 'rumah_penghulu_images/Dapur/coconut_grater.png',
    'kacip.gltf': 'rumah_penghulu_images/Dapur/kacip.png',
    'millstone.gltf': 'rumah_penghulu_images/Dapur/millstone.png',
    'pestle-mortar.gltf': 'rumah_penghulu_images/Dapur/pestle_and_mortar.png',
    // Rumah Tengah artifacts
    'charcoal-iron.gltf': 'rumah_penghulu_images/Rumah Tengah/charcoal_iron.png',
    'clay.gltf': 'rumah_penghulu_images/Rumah Tengah/clay.png',
    'congkak.gltf': 'rumah_penghulu_images/Rumah Tengah/congkak.png',
    'batu-seremban.gltf': 'rumah_penghulu_images/Rumah Tengah/batu_seremban.png',
    'labu-sayong.gltf': 'rumah_penghulu_images/Rumah Tengah/labu_sayong.png',
    'kendi.gltf': 'rumah_penghulu_images/Rumah Tengah/kendi.png',
    'sarong.gltf': 'rumah_penghulu_images/Rumah Tengah/sarong.png',
    'tin-mining.gltf': 'rumah_penghulu_images/Rumah Tengah/tin_mining.png',
    'carvings.gltf': 'rumah_penghulu_images/Rumah Tengah/carvings.png',
    // Balai artifacts
    'telephone.gltf': 'rumah_penghulu_images/Balai/telephone.png',
    'vintage-camera.gltf': 'rumah_penghulu_images/Balai/camera.png',
    'cert.gltf': 'rumah_penghulu_images/Balai/certificate.png'
};

// Artifact Data
const artifactsData = {
    'ruang-tamu.gltf': {
        name: 'Ruang Tamu',
        description: 'In traditional Malay houses, the living room is commonly used as the main space for wedding ceremonies, as it is the largest area for welcoming guests and conducting important rituals. During weddings, a yellow ceremonial seat called the pelamin is placed in this space for the bride and groom. In Malaysia, yellow is traditionally associated with royalty and the king. Therefore, it is a common saying to refer to the couple as the "king of the day," symbolizing that they are treated with honor and respect like royalty throughout their wedding day'
    },
    'tepak-sirih.gltf': {
        name: 'Tepak Sirih',
        description: 'Betel chewing set (tepak sirih) are made in a variety of materials, such as silver, gold, and bronze. Sirih (betel leaf) chewing was a common social practice in Malay culture, to offer it to a visitor was an important gesture of welcome and acceptance into a family or community'
    },
    'tekat.gltf': {
        name: 'Tekat',
        description: 'Tekat, an embroidery is an art that takes the form of gilded work on a base fabric of velvet with known gold-thread embroidery. The velvet is usually a deep colour such as ruby red, burgundy or yellow, which comes with golden thread. Such embroidery designs showcase possession of the privileged and wealthy. Tekat is well known for its magnificent stitching, which is traditionally used for decorations for special occasions such as weddings, circumcisions and other traditional Malay functions. The human life is a design commonly featured in traditional Malay patterns. There are 3 types of tekat designs – the most common is single "sulaman", in order to portray symbolical and theme designs in ornate fashion around it. The second is called "tekat gubah" which contains volume embroidery design moulded entirely under the surface. The third is "tekat timbul" which uses threads that are thicker and more prominent. Tekat is mainly used to decorate ceremonial artefacts, textiles, such as tilam nipah, pelamin, fans and wedding equipage. Tekat is a imaginative interpretation that transforms the beauty and majesty of the natural surroundings into artistry work of art.'
    },
    'permainan-traditional.gltf': {
        name: 'Permainan Traditional',
        description: ''
    },
    'wau.gltf': {
        name: 'Wau',
        description: 'Wau is a traditional Malay kite with unique variations in every state, particularly along the east coast. The wau shown here is a variation known as Wau Bulan (Moon Kite) — a popular design famous in Kelantan. The making of such kites is a meticulous process and is often done by skilled artisans. The wau functions as a kite although some are made for decorative purposes. The wau is made from flexible bamboo and coloured craft paper or fabric such as batik. The bamboo serves to be the kite frame, with strings used to keep its form intact. This flexibility is important to make the wau symmetrical and well-balanced for its flight. The craft paper and fabric is typically hand painted with floral or plant motifs. The designs (though more elaborate than shadow puppets) often have a rope on the contemporary side. The coloured papers are embossed designs are then pasted, layer by layer, onto the bamboo frame. Once dried, the wau is complete. Kite-flying competitions have been constant since its emergence. One such famous festival is the Pasir Gudang World Kite Festival that takes place annually in Johor, towards the beginning of the year. It showcases a diverse array of large kites, both local and international, each with their own unique flair.'
    },
    'coronation-china.gltf': {
        name: 'Queen Elizabeth II\'s Coronation China',
        description: 'The objects on display are inspired by household items and decorations from the 1950s. This includes the fine china commemorating Queen Elizabeth II\'s coronation in 1953, which illustrates Malaya\'s history as an English colony, given that it was common at the time for memorabilia of the new monarch to be distributed and bought within Commonwealth countries. The juxtaposition of Western and Eastern household items are a common sight in the average Malaysian\'s interior.'
    },
    'sam-fong-powder.gltf': {
        name: 'Sam Fong Powder',
        description: 'The product shown in the image is the Sam Fong Hai Tong Powder (also known as Bedak Sam Fong Hai Tong). Originated from Hong Kong-based Sam Fong Cosmetic Co. Ltd., which was established in 1933. It was a popular and affordable makeup staple for women across Asia, including in Malaysia, during a time when cosmetic brands were limited. Traditional uses: The powder was traditionally used by Chinese ladies and older women to "freshen" a clean complexion to help control facial oil and enhance smooth complexion. It was believed to provide a faint floral scent and whitening effect. Malay use: Malay women also used this powder as often associated with the "bedak sejuk" (cooling powder), which creates that the skin hydrated while also adding fragrance. Modern use: Although no longer a popular or mass use product today, it remains sought after by collectors as well as used for display through vintage cosmetics. Some powder cases are used as decorative containers, while others keep as memorabilia.'
    },
    'bed-1.gltf': {
        name: 'Bed 1',
        description: ''
    },
    'bed-2.gltf': {
        name: 'Bed 2',
        description: ''
    },
    'bunga-rampai.gltf': {
        name: 'Bunga Rampai',
        description: 'Bunga rampai or potpourri is usually made of pandan leaves and a mixture of fragrant flowers, all cut or shredded into fine slices. The shredded pandan and flowers would then be put in a bowl or small bags – these can then be placed in your wardrobe or anywhere in your house or even in your car. To keep the bunga rampai fresh and the smell last longer/stronger, some prefer to squeeze kaffir lime juice on it. Bunga rampai is often used as a natural air freshener, and as cockroaches do not like the smell of pandan, it can also be used as an insect repellent. We make our own bunga rampai from pandan leaves and flowers that grow in our Heritage Garden, for use in our Heritage Centre and Rumah Penghulu Abu Seman. In traditional Malay society, bunga rampai is used in several cultural ceremonies such as the \'adat menepung tawar\' or blessing ceremony at Malay weddings, engagement ceremony, circumcision ceremony, or baby\'s rite of passage called \'Cukur Jambul.\''
    },
    'coconut-grater.gltf': {
        name: 'Coconut Grater',
        description: 'The coconut grater used to be vital tool in every kitchen. Used to scrape the flesh of coconuts which is then used to make coconut milk and grated coconut.'
    },
    'kacip.gltf': {
        name: 'Kacip',
        description: 'Kacip is a metal tool traditionally used to cut betel nuts. It is associated with betel chewing practices and is often finely crafted with decorative motifs. Apart from its practical use, kacip also serves as an important tool in various ceremonial customs for the Malays, such as in traditional engagement party (pertunangan). There is also a tradition belief that placing a kacip underneath a pillow while sleeping is believed to ward off evil spirits.'
    },
    'millstone.gltf': {
        name: 'Millstone',
        description: 'Millstone were used in the older days to grind rice, wheat or other grains. The millstone was ground against the lower stone to make flour. A millstone is made of two circular flat stones, attached to each other. The upper stone has a central opening that collected the milled slurry and directed it to a point. Over time, the lower stone loses the texture and needs to be resurfaced.'
    },
    'pestle-mortar.gltf': {
        name: 'Pestle and Mortar',
        description: 'Lesung batu (pestle and mortar) is made of hard stone. Used traditionally for grinding spices and making sambal. The batu giling (stone roller) is used to flatten or grind ingredients.'
    },
    'charcoal-iron.gltf': {
        name: 'Charcoal iron',
        description: 'The product made of copper from 1900-1970'
    },
    'clay.gltf': {
        name: 'Clay',
        description: 'In traditional Malay architecture, clay is considered one of the inorganic materials used to create tiles for roofing construction. This is because it is durable, fireproof, nature and its ability to retain moisture when it rains, which then evaporates cooling the interiors. Clay is also used in other traditional Malay crafts throughout Malaysia and the wider Southeast Asia. The half-bottle terracotta – This style of clay tiles came into Malay life with the arrival of the Portuguese in 1511. As such, it visually stands out as more Mediterranean and is more commonly found in former Portuguese colony of Malacca, but can still be spotted in Penang and Singapore. S-shaped tile – This tile was introduced to Malaya during the Dutch colonial era in the 17th century, which then replaced the Portuguese half-bottle tile. S-shaped tiles are semi-circular in shape and are arranged more closely together than half-bottle tiles, making them interlock with one another. This tile is also significantly manufactured by the Dutch. Marseille tile – Originating from France, this tile was introduced to Malaya by the British and became popular in the early 20th century. Marseille tiles are a traditional flat roof tile designed to overlap with one another, making it suitable for all kinds of roof shapes. Singhora tile – This type of tile is unique to Kelantan and Terengganu in Malaysia. Its origins derive from Kelantanese–Thai craftsmanship, with the term "Singhora" being the original place in southern Thailand. It is very thin, almost 3–4 mm, and is rectangular with "V" shape on its surface. When arranged, it is placed horizontally and forms a distinct fish scale pattern. Nowadays, the singhora clay tile is mostly replaced for renovation or restoring the roofing of old buildings.'
    },
    'congkak.gltf': {
        name: 'Congkak',
        description: 'Congkak is one of the most well-known traditional games in Malaysia, especially popular amongst the Malay community. Congkak is played on a wooden board with seven small cavities on each side to help children stay focused while building up concentration and brain work. The game typically begins with two players sitting face to face. Each player has seven holes on their side with seven seeds or stones placed in each hole. The game ends when one player\'s side is empty. The winner is the player with the largest amount of seeds or stones collected in their house.'
    },
    'batu-seremban.gltf': {
        name: 'Batu Seremban',
        description: ''
    },
    'labu-sayong.gltf': {
        name: 'Labu sayong',
        description: 'Labu Sayong is a type of pottery container used to store water and is made of earthen clay. In Malaysia, Labu Sayong making is very synonymous to Kuala Kangsar, Perak. It is said that Labu Sayong was developed among the original inhabitants of Perak by the people from Sayong village, as each craft is carried out manually with basic equipment. The unique shape resembles a gourd (labu), hence the name. Labu Sayong is porous, allowing water stored inside to cool naturally, making it very suitable for the tropical climate. The traditional technique of making Labu Sayong is by using the "Teknik Lilit", which requires the clay to be rolled into long thin strands and coiled around a circular base. Apart from using Labu Sayong as a normal water container, it is believed that drinking water from Labu Sayong can help cure fever, fatigue, and stomach illnesses.'
    },
    'kendi.gltf': {
        name: 'Kendi',
        description: 'Kendi (kendil) is a water vessel and is a common household item in Malay household. The kendil is a wash basin. The water is delicately held in a traditional vessel known as kendi. The holes found at the base of the kendil are used as a wash basin for ritual cleansing. The water to filter through.'
    },
    'sarong.gltf': {
        name: 'Sarong',
        description: 'Sarong is a rectangular cloth worn around the waist by men and women in Southeast Asia. It is commonly worn at home or during religious occasions. Sarongs are made of cotton or silk and come in various patterns. The division is divided into three main parts, which are the "kepala" (head) of the cloth, the "badan" (body), and the "kaki kain" (borders). These parts determine how the sarong should be worn. Sarongs are very versatile and can be easily adapted depending on the situation. Apart of being used as a garment, sarong can be used as a head cover, headgear and sleeping or resting mat. Sarong can also be used as a blanket, baby carrier, or baby cradle.'
    },
    'tin-mining.gltf': {
        name: 'Tin mining',
        description: ''
    },
    'carvings.gltf': {
        name: 'Carvings',
        description: ''
    },
    'telephone.gltf': {
        name: 'Telephone',
        description: 'An antique L.M. Ericsson Skeletal desk telephone also know as "Eiffel Tower" or "Spider"'
    },
    'vintage-camera.gltf': {
        name: 'Vintage Camera',
        description: 'This vintage camera was used to capture images using film. With the back open, a roll of film inserted into the chamber and the film head is pulled out and inserted into the intake slot. Once the back is closed, the roller is pushed several times to pull the film around the intake slot. When a film camera takes a picture, the camera lens briefly exposes the film strip to an image that being magnified through the lens and once captured, the latent image can be developed into a negative in turn be projected onto light-sensitive photo paper to create a photograph. Nowadays, it is very easy to take pictures with digital cameras or smartphones and the results can be seen immediately.'
    },
    'cert.gltf': {
        name: 'Cert',
        description: ''
    }
};

// State Management
const STORAGE_KEY = 'rumah_penghulu_state';
let memoryState = { unlockedRooms: [] };

function getState() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.warn('localStorage not available, using memory state');
        return memoryState;
    }
    return { unlockedRooms: [] };
}

function saveState(state) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        memoryState = state;
    }
}

function unlockRoom(roomId) {
    const state = getState();
    // Sequential Access: Clear previous rooms, only allow the new one
    state.unlockedRooms = [roomId];
    saveState(state);
    return true;
}

function isRoomUnlocked(roomId) {
    const state = getState();
    return state.unlockedRooms.includes(roomId);
}

// Page Specific Logic

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('rooms.html')) {
        initRoomsPage();
    } else if (path.includes('room-detail.html')) {
        initDetailPage();
    } else if (path.includes('scanner.html')) {
        initScannerPage();
    } else if (path.includes('viewer.html')) {
        initViewerPage();
    }
});

function initRoomsPage() {
    const grid = document.getElementById('rooms-grid');
    const scanBtn = document.getElementById('scan-qr-btn');

    function renderGrid() {
        grid.innerHTML = '';
        roomsData.forEach(room => {
            const unlocked = isRoomUnlocked(room.id);
            const card = document.createElement('div');
            card.className = `card room-card ${unlocked ? 'unlocked' : 'locked'}`;

            card.innerHTML = `
                <div class="room-img-container">
                    <img src="${room.image}" alt="${room.name}" class="room-img">
                    ${!unlocked ? '<div class="lock-overlay"><span class="lock-text">LOCKED</span></div>' : ''}
                </div>
                <div class="room-info">
                    <h3>${room.name}</h3>
                    <p>${unlocked ? 'Tap to explore' : 'Scan to access'}</p>
                </div>
            `;

            if (unlocked) {
                card.addEventListener('click', () => {
                    window.location.href = `room-detail.html?id=${room.id}`;
                });
                card.style.cursor = 'pointer';
            } else {
                card.style.opacity = '0.6';
            }

            grid.appendChild(card);
        });
    }

    if (scanBtn) {
        scanBtn.addEventListener('click', () => {
            const modal = document.getElementById('qr-modal');
            const closeBtn = document.getElementById('close-qr');

            modal.style.display = 'flex';

            // Initialize QR Scanner
            const html5QrCode = new Html5Qrcode("reader");

            const qrCodeSuccessCallback = (decodedText, decodedResult) => {
                // Check if scanned text matches a room ID
                const room = roomsData.find(r => r.id === decodedText);

                if (room) {
                    html5QrCode.stop().then(() => {
                        modal.style.display = 'none';
                        unlockRoom(room.id);
                        alert(`Access Granted: ${room.name}`);
                        renderGrid();
                    }).catch(err => console.error(err));
                } else {
                    alert(`Invalid Code: ${decodedText}. Please scan a valid room code.`);
                }
            };

            const config = { fps: 10, qrbox: { width: 250, height: 250 } };

            // Prefer back camera
            html5QrCode.start({ facingMode: "environment" }, config, qrCodeSuccessCallback)
                .catch(err => {
                    console.error("Error starting scanner", err);
                    alert("Could not start camera. Ensure you are using HTTPS (Netlify) and have granted permissions.");
                    modal.style.display = 'none';
                });

            closeBtn.onclick = () => {
                html5QrCode.stop().then(() => {
                    modal.style.display = 'none';
                }).catch(err => {
                    console.error("Failed to stop", err);
                    modal.style.display = 'none';
                });
            };
        });
    }

    renderGrid();
}

function initDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const roomId = params.get('id');
    const room = roomsData.find(r => r.id === roomId);

    if (!room) {
        console.error("Room not found");
        return;
    }

    // Check if actually unlocked
    if (!isRoomUnlocked(roomId)) {
        alert("This room is locked. Please scan the QR code first.");
        window.location.href = 'rooms.html';
        return;
    }

    const titleEl = document.getElementById('room-title');
    if (titleEl) titleEl.textContent = room.name;

    const descEl = document.getElementById('room-desc');
    if (descEl) descEl.textContent = room.description;

    const imgEl = document.getElementById('room-img');
    if (imgEl) imgEl.src = room.image;

    const artifactList = document.getElementById('artifact-list');
    if (artifactList) {
        room.artifacts.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="viewer.html?model=${item.model}">${item.name}</a>`;
            artifactList.appendChild(li);
        });
    }
}

function initScannerPage() {
    const detectBtn = document.getElementById('detect-btn');
    const resultCard = document.getElementById('scan-result');
    const cameraView = document.getElementById('camera-view');
    const video = document.getElementById('camera-feed');
    const errorMsg = document.getElementById('camera-error');

    let model, maxPredictions;
    let isPredicting = false;

    // Load Model
    async function loadModel() {
        const modelURL = "models/tcs-object-identifier/model.json";
        const metadataURL = "models/tcs-object-identifier/metadata.json";

        try {
            model = await tmImage.load(modelURL, metadataURL);
            maxPredictions = model.getTotalClasses();
            console.log("Model Loaded:", maxPredictions, "classes");
        } catch (e) {
            console.error("Model Load Error:", e);
            if (errorMsg) {
                errorMsg.style.display = 'block';
                errorMsg.textContent = "Failed to load AI Model.";
            }
        }
    }

    // Start Camera
    async function setupCamera() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error("Browser API not supported");
        }
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: 224, height: 224 }
        });
        video.srcObject = stream;
        return new Promise((resolve) => {
            video.onloadedmetadata = () => {
                resolve(video);
            };
        });
    }

    async function predictLoop() {
        if (!isPredicting) return;
        if (model && video) {
            const prediction = await model.predict(video);

            // Find highest probability
            let bestClass = "";
            let bestConf = 0;

            for (let i = 0; i < maxPredictions; i++) {
                if (prediction[i].probability > bestConf) {
                    bestConf = prediction[i].probability;
                    bestClass = prediction[i].className;
                }
            }

            // Threshold > 85%
            if (bestConf > 0.85) {
                showResult(bestClass);
                isPredicting = false; // Stop scanning once found
            } else {
                requestAnimationFrame(predictLoop);
            }
        }
    }

    function showResult(className) {
        if (!resultCard) return;

        // Map detected class to UI Data
        const titleEl = resultCard.querySelector('h4');
        const descEl = resultCard.querySelector('div p');
        const imgEl = resultCard.querySelector('img');
        const btn = resultCard.querySelector('button');

        /*
            Model Labels: "LABU SAYONG", "CONGKAK"
        */

        if (className === "LABU SAYONG") {
            titleEl.textContent = "Labu Sayong";
            descEl.textContent = "Traditional Malay clay water pitcher from Perak. Known for its cooling properties.";
            imgEl.src = "https://placehold.co/100x100/4A3728/D4AF37?text=Labu";
        } else if (className === "CONGKAK") {
            titleEl.textContent = "Congkak";
            descEl.textContent = "A traditional mancala game of Malay origin played with marbles and a wooden board.";
            imgEl.src = "https://placehold.co/100x100/6F5643/FAF9F6?text=Congkak";
        } else {
            // Fallback
            titleEl.textContent = className;
            descEl.textContent = "Object detected.";
        }

        // Reset UI
        detectBtn.textContent = "Detect Object";
        detectBtn.disabled = false;
        if (cameraView) cameraView.classList.remove('scanning');

        resultCard.style.display = 'block';
        setTimeout(() => resultCard.classList.add('slide-up'), 10);
    }

    // Initialize
    (async () => {
        try {
            await loadModel();
            await setupCamera();
            video.play();
        } catch (err) {
            console.error(err);
            if (errorMsg) {
                errorMsg.style.display = 'block';
                errorMsg.textContent = "Camera access denied.";
            }
        }
    })();


    if (detectBtn) {
        detectBtn.addEventListener('click', () => {
            if (!model) { alert("Model loading..."); return; }

            detectBtn.textContent = "Scanning...";
            detectBtn.disabled = true;
            if (cameraView) cameraView.classList.add('scanning');

            isPredicting = true;
            predictLoop();
        });
    }
}

function initViewerPage() {
    const params = new URLSearchParams(window.location.search);
    const modelName = params.get('model');
    const modelViewer = document.querySelector("model-viewer");

    if (modelViewer && modelName) {
        modelViewer.src = `models/${modelName}`;
    }

    // Update artifact name and description
    if (modelName && artifactsData[modelName]) {
        const artifact = artifactsData[modelName];
        const titleEl = document.querySelector('.card h3');
        const descEl = document.querySelector('.card p');
        const imageContainer = document.getElementById('artifact-image-container');
        const imageEl = document.getElementById('artifact-image');
        
        if (titleEl) {
            titleEl.textContent = artifact.name;
        }
        
        if (descEl) {
            descEl.textContent = artifact.description || '';
        }
        
        // Display image for artifacts
        if (artifactImages[modelName] && imageContainer && imageEl) {
            imageEl.src = artifactImages[modelName];
            imageEl.alt = artifact.name;
            imageContainer.style.display = 'block';
        } else if (imageContainer) {
            imageContainer.style.display = 'none';
        }
    }
}
