import React from 'react';
import { SafeAreaView, StyleSheet, Platform, StatusBar, View } from 'react-native';
import { WebView } from 'react-native-webview';

// SUPABASE BİLGİLERİNİ BURAYA YAPIŞTIR:
const SUPABASE_URL = 'SUPABASE_URL_BURAYA';
const SUPABASE_KEY = 'SUPABASE_PUBLISHABLE_KEY_BURAYA';

const htmlContent = `
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Renk Matrisi</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body {
      background: #090d16;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-height: 100vh;
      padding: 16px;
    }
    .header { text-align: center; margin-bottom: 12px; }
    .header h1 { font-size: 24px; font-weight: 900; color: #a855f7; letter-spacing: 0.5px; }
    .header p { font-size: 13px; color: #94a3b8; margin-top: 3px; }

    .hud {
      width: 100%;
      max-width: 360px;
      display: flex;
      justify-content: space-around;
      background: #131b2e;
      border: 1px solid #26334d;
      border-radius: 14px;
      padding: 10px;
      margin-bottom: 14px;
    }
    .hud-box { text-align: center; }
    .hud-label { font-size: 11px; color: #94a3b8; text-transform: uppercase; }
    .hud-val { font-size: 20px; font-weight: 800; color: #38bdf8; }

    .status-banner {
      width: 100%;
      max-width: 360px;
      text-align: center;
      padding: 9px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 700;
      margin-bottom: 14px;
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      width: 100%;
      max-width: 320px;
      margin-bottom: 16px;
    }
    .cell {
      aspect-ratio: 1;
      background: #162033;
      border: 2px solid #283652;
      border-radius: 16px;
      cursor: pointer;
      transition: transform 0.1s, background 0.15s, box-shadow 0.15s;
    }
    .cell:active { transform: scale(0.95); }

    /* Hücre Renkleri (Aktif olduğunda) */
    .c0.active { background: #ef4444; border-color: #fca5a5; box-shadow: 0 0 20px #ef4444; }
    .c1.active { background: #f97316; border-color: #fdba74; box-shadow: 0 0 20px #f97316; }
    .c2.active { background: #eab308; border-color: #fde047; box-shadow: 0 0 20px #eab308; }
    .c3.active { background: #22c55e; border-color: #86efac; box-shadow: 0 0 20px #22c55e; }
    .c4.active { background: #06b6d4; border-color: #67e8f9; box-shadow: 0 0 20px #06b6d4; }
    .c5.active { background: #3b82f6; border-color: #93c5fd; box-shadow: 0 0 20px #3b82f6; }
    .c6.active { background: #8b5cf6; border-color: #c4b5fd; box-shadow: 0 0 20px #8b5cf6; }
    .c7.active { background: #ec4899; border-color: #f9a8d4; box-shadow: 0 0 20px #ec4899; }
    .c8.active { background: #14b8a6; border-color: #5eead4; box-shadow: 0 0 20px #14b8a6; }

    .start-btn {
      width: 100%;
      max-width: 320px;
      padding: 13px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, #9333ea, #3b82f6);
      color: white;
      font-size: 16px;
      font-weight: 800;
      cursor: pointer;
      margin-bottom: 16px;
    }
    .start-btn:disabled { opacity: 0.5; cursor: not-allowed; }

    .modal {
      display: none;
      width: 100%;
      max-width: 360px;
      background: #131b2e;
      border: 1px solid #a855f7;
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 16px;
      text-align: center;
    }
    .modal h2 { color: #f87171; font-size: 19px; margin-bottom: 6px; }
    .modal p { font-size: 14px; color: #cbd5e1; margin-bottom: 12px; }
    .input-row { display: flex; gap: 8px; margin-bottom: 8px; }
    input {
      flex: 1;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid #475569;
      background: #0f172a;
      color: #fff;
      font-size: 14px;
      outline: none;
    }
    .btn-save {
      padding: 10px 16px;
      border: none;
      border-radius: 10px;
      background: #22c55e;
      color: #052e16;
      font-weight: 800;
      cursor: pointer;
    }
    .btn-save:disabled { background: #475569; color: #94a3b8; }
    .save-msg { font-size: 12px; min-height: 16px; color: #4ade80; }

    .leaderboard {
      width: 100%;
      max-width: 360px;
      background: #131b2e;
      border: 1px solid #26334d;
      border-radius: 14px;
      padding: 14px;
    }
    .leaderboard h3 {
      font-size: 14px;
      color: #e2e8f0;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #26334d;
      padding-bottom: 6px;
    }
    .score-list { display: flex; flex-direction: column; gap: 6px; max-height: 160px; overflow-y: auto; }
    .score-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #090d16;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 13px;
    }
    .rank { font-weight: 800; color: #facc15; margin-right: 6px; }
    .p-name { font-weight: 600; color: #f1f5f9; }
    .p-meta { font-size: 11px; color: #94a3b8; margin-left: 5px; }
    .p-score { font-weight: 800; color: #a855f7; }
  </style>
</head>
<body>

  <div class="header">
    <h1>🧠 RENK MATRİSİ</h1>
    <p>Yanan karelerin sırasını takip et ve tekrarla!</p>
  </div>

  <div class="hud">
    <div class="hud-box">
      <div class="hud-label">Skor</div>
      <div class="hud-val" id="scoreVal">0</div>
    </div>
    <div class="hud-box">
      <div class="hud-label">Tur</div>
      <div class="hud-val" id="roundVal">0</div>
    </div>
  </div>

  <div class="status-banner" id="statusText">Başlamak için aşağıdaki butona bas</div>

  <div class="grid" id="grid">
    <div class="cell c0" data-idx="0"></div>
    <div class="cell c1" data-idx="1"></div>
    <div class="cell c2" data-idx="2"></div>
    <div class="cell c3" data-idx="3"></div>
    <div class="cell c4" data-idx="4"></div>
    <div class="cell c5" data-idx="5"></div>
    <div class="cell c6" data-idx="6"></div>
    <div class="cell c7" data-idx="7"></div>
    <div class="cell c8" data-idx="8"></div>
  </div>

  <button class="start-btn" id="startBtn" onclick="startGame()">Oyunu Başlat</button>

  <div class="modal" id="gameOverModal">
    <h2>YANLIŞ KARE! OYUN BİTTİ</h2>
    <p>Toplam Skorun: <strong id="finalScore" style="color:#a855f7;">0</strong> (<span id="finalRound">0</span>. Tur)</p>
    <div class="input-row">
      <input type="text" id="playerName" placeholder="Adın veya Takma Adın" maxlength="18" />
      <button class="btn-save" id="saveBtn" onclick="saveScore()">Kaydet</button>
    </div>
    <div class="save-msg" id="saveMsg"></div>
  </div>

  <div class="leaderboard">
    <h3>
      <span>🏆 En İyi Hafızalar</span>
      <span style="font-size:11px; color:#94a3b8;">Supabase</span>
    </h3>
    <div class="score-list" id="scoreList">
      <div style="text-align:center; color:#94a3b8; font-size:12px; padding:8px;">Skorlar yükleniyor...</div>
    </div>
  </div>

  <script>
    const supabaseUrl = '${SUPABASE_URL}';
    const supabaseKey = '${SUPABASE_KEY}';
    let db = null;

    try {
      if (window.supabase && supabaseUrl.startsWith('http')) {
        db = window.supabase.createClient(supabaseUrl, supabaseKey);
      }
    } catch (e) {}

    const cells = document.querySelectorAll('.cell');
    const statusText = document.getElementById('statusText');
    const startBtn = document.getElementById('startBtn');
    const scoreVal = document.getElementById('scoreVal');
    const roundVal = document.getElementById('roundVal');

    let sequence = [];
    let playerStep = 0;
    let score = 0;
    let round = 0;
    let isShowing = false;
    let isPlaying = false;
    let scoreSaved = false;

    function flashCell(idx, duration = 400) {
      return new Promise(resolve => {
        const cell = cells[idx];
        cell.classList.add('active');
        setTimeout(() => {
          cell.classList.remove('active');
          setTimeout(resolve, 150);
        }, duration);
      });
    }

    async function nextRound() {
      isShowing = true;
      playerStep = 0;
      round++;
      roundVal.textContent = round;
      statusText.style.color = '#fbbf24';
      statusText.textContent = 'Dikkatle İzle... (' + round + ' adım)';

      const randomIdx = Math.floor(Math.random() * 9);
      sequence.push(randomIdx);

      await new Promise(r => setTimeout(r, 500));

      const speed = Math.max(220, 460 - round * 20);
      for (let i = 0; i < sequence.length; i++) {
        await flashCell(sequence[i], speed);
      }

      isShowing = false;
      statusText.style.color = '#4ade80';
      statusText.textContent = 'Sıra Sende! Kareleri tekrarla';
    }

    function startGame() {
      sequence = [];
      playerStep = 0;
      score = 0;
      round = 0;
      isPlaying = true;
      scoreSaved = false;
      scoreVal.textContent = '0';
      roundVal.textContent = '0';
      startBtn.disabled = true;
      startBtn.textContent = 'Oyun Devam Ediyor...';
      document.getElementById('gameOverModal').style.display = 'none';
      document.getElementById('saveBtn').disabled = false;
      document.getElementById('saveMsg').textContent = '';
      nextRound();
    }

    async function handleCellClick(idx) {
      if (!isPlaying || isShowing) return;

      flashCell(idx, 200);

      if (idx === sequence[playerStep]) {
        score += 10;
        scoreVal.textContent = score;
        playerStep++;

        if (playerStep === sequence.length) {
          score += round * 15;
          scoreVal.textContent = score;
          statusText.style.color = '#38bdf8';
          statusText.textContent = 'Harika! Sonraki tura geçiliyor...';
          isShowing = true;
          setTimeout(nextRound, 700);
        }
      } else {
        isPlaying = false;
        statusText.style.color = '#f87171';
        statusText.textContent = 'Hatalı dokunuş! Oyun bitti.';
        startBtn.disabled = false;
        startBtn.textContent = 'Tekrar Oyna';
        document.getElementById('finalScore').textContent = score;
        document.getElementById('finalRound').textContent = round;
        document.getElementById('gameOverModal').style.display = 'block';
      }
    }

    cells.forEach(cell => {
      const idx = parseInt(cell.getAttribute('data-idx'), 10);
      cell.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        handleCellClick(idx);
      });
    });

    async function loadLeaderboard() {
      const scoreList = document.getElementById('scoreList');
      if (!db) {
        scoreList.innerHTML = '<div style="text-align:center; color:#fbbf24; font-size:12px; padding:8px;">Skor tablosu için App.js içine SUPABASE_URL ve KEY girin.</div>';
        return;
      }

      const { data, error } = await db
        .from('matris_skorlar')
        .select('*')
        .order('skor', { ascending: false })
        .limit(10);

      if (error) {
        scoreList.innerHTML = '<div style="color:#f87171; font-size:12px;">Hata: ' + error.message + '</div>';
        return;
      }

      if (!data || data.length === 0) {
        scoreList.innerHTML = '<div style="text-align:center; color:#94a3b8; font-size:12px; padding:8px;">Henüz skor yok. İlk skoru sen kaydet!</div>';
        return;
      }

      scoreList.innerHTML = data.map((row, idx) => \`
        <div class="score-item">
          <div>
            <span class="rank">#\${idx + 1}</span>
            <span class="p-name">\${escapeHtml(row.oyuncu_adi)}</span>
            <span class="p-meta">(Tur \${row.tur})</span>
          </div>
          <div class="p-score">\${row.skor} puan</div>
        </div>
      \`).join('');
    }

    async function saveScore() {
      if (scoreSaved) return;
      const nameInput = document.getElementById('playerName');
      const saveBtn = document.getElementById('saveBtn');
      const saveMsg = document.getElementById('saveMsg');
      const oyuncu_adi = nameInput.value.trim();

      if (!db) {
        saveMsg.style.color = '#f87171';
        saveMsg.textContent = 'Önce App.js içine Supabase URL ve Key girin!';
        return;
      }

      if (!oyuncu_adi) {
        saveMsg.style.color = '#f87171';
        saveMsg.textContent = 'Lütfen adınızı girin!';
        return;
      }

      saveBtn.disabled = true;
      saveMsg.style.color = '#94a3b8';
      saveMsg.textContent = 'Supabase\\'e kaydediliyor...';

      const { error } = await db
        .from('matris_skorlar')
        .insert([{ oyuncu_adi, skor: score, tur: round }]);

      if (error) {
        saveBtn.disabled = false;
        saveMsg.style.color = '#f87171';
        saveMsg.textContent = 'Hata: ' + error.message;
      } else {
        scoreSaved = true;
        saveMsg.style.color = '#4ade80';
        saveMsg.textContent = 'Skorun kaydedildi!';
        loadLeaderboard();
      }
    }

    function escapeHtml(str) {
      if (!str) return '';
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    loadLeaderboard();
  </script>
</body>
</html>
`;

export default function App() {
  if (Platform.OS === 'web') {
    const encodedHtml = 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent);
    return (
      <View style={styles.container}>
        <iframe
          src={encodedHtml}
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="Renk Matrisi"
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#090d16" />
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090d16',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#090d16',
  },
});