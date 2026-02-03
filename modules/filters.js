// ==========================================
// 🎯 MODULE: FILTERS
// Áp dụng bộ lọc dữ liệu
// ==========================================

// Áp dụng bộ lọc
function applyFilters() {
    const minGoldDiff = parseInt(document.getElementById('minGoldDiff').value) || 0;
    const minKills = parseInt(document.getElementById('minKills').value) || 0;
    const analysisType = document.getElementById('analysisType').value;

    filteredData = allData.filter(match => {
        const goldDiff = Math.abs(match.blueGoldDiff || 0);
        const kills = match.blueKills || 0;

        // Điều kiện lọc
        let passGold = goldDiff >= Math.abs(minGoldDiff);
        let passKills = kills >= minKills;

        // Điều kiện loại phân tích
        let passType = true;
        if (analysisType === 'closegame') {
            passType = goldDiff <= 2000;
        } else if (analysisType === 'stomped') {
            passType = goldDiff > 2000;
        }

        return passGold && passKills && passType;
    });

    updateDashboard();
    console.log(`🔍 Bộ lọc áp dụng: ${filteredData.length} trận trùng khớp`);
}

// Reset bộ lọc
function resetFilters() {
    document.getElementById('minGoldDiff').value = '0';
    document.getElementById('minKills').value = '0';
    document.getElementById('analysisType').value = 'all';
    
    filteredData = [...allData];
    updateDashboard();
    console.log(`🔄 Reset bộ lọc`);
}
