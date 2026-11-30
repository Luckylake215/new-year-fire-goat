// ===== Состояние: сохранения, искры, календарь дверц =====
const State = {
  KEY: 'fireGoatSave_v1',
  data: { sparks: 0, treeLevel: 1, days: {} },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) this.data = Object.assign(this.data, JSON.parse(raw));
    } catch (e) {
      // повреждённое сохранение — начнём с чистого листа
    }
  },

  save() {
    localStorage.setItem(this.KEY, JSON.stringify(this.data));
  },

  addSparks(n) {
    this.data.sparks += n;
    this.save();
  },

  completeDay(n, reward) {
    if (!this.data.days[n]) {
      this.data.days[n] = { done: true };
      this.addSparks(reward);
    }
  },

  isDayDone(n) {
    return !!(this.data.days[n] && this.data.days[n].done);
  },

  // Дверца дня N открывается только когда наступило N декабря 2026
  // Тестовый режим для разработки: добавь к адресу ?unlock=all
  isDayAvailable(n) {
    const params = new URLSearchParams(location.search);
    if (params.has('unlock')) return true;
    return new Date() >= new Date(2026, 11, n, 0, 0, 0);
  },

  // Сколько мс осталось до 1 декабря 2026, 00:00
  msUntilStart() {
    return new Date(2026, 11, 1, 0, 0, 0) - Date.now();
  }
};

State.load();