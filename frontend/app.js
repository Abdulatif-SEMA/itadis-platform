const TOKEN_KEY = "itadis_token";
const LANG_KEY = "itadis_lang";
const THEME_KEY = "itadis_theme";

const I18N = {
  ky: {
    brandSubtitle: "Окуу борбору · Билим берүү платформасы",
    themeDark: "Караңгы",
    themeLight: "Жарык",
    logout: "Чыгуу",
    accountSettingsBtn: "Аккаунт жөндөөлөрү",
    accountSettingsTitle: "Аккаунт жөндөөлөрү",
    tabLogin: "Кирүү",
    tabRegister: "Катталуу",
    emailLabel: "Email",
    passwordLabel: "Сыр сөз",
    roleSelectLabel: "Роль",
    roleStudentOpt: "Студент (student)",
    roleTeacherOpt: "Окутуучу (teacher)",
    groupSelectLabel: "Тайпага жетүү",
    noGroupOption: "Тайпасыз",
    forgotPasswordBtn: "Сыр сөздү унуттуңузбу?",
    resetTitle: "Сыр сөздү калыбына келтирүү",
    sendCodeBtn: "Код алуу",
    resetCodeLabel: "Ырастоо коду",
    newPasswordLabel: "Жаңы сыр сөз (кеминде 6 белги)",
    saveNewPasswordBtn: "Сыр сөздү өзгөртүү",
    codeSentMsg: "Код жөнөтүлдү (15 мүнөт жарактуу). Код: ",
    passwordResetSuccess: "Сыр сөз жаңыртылды. Эми жаңы сыр сөз менен кириңиз.",
    loginBtn: "Кирүү",
    fullNameLabel: "Аты-жөнү",
    passwordMinLabel: "Сыр сөз (кеминде 6 белги)",
    registerBtn: "Аккаунт түзүү",
    firstUserHint: "Биринчи катталган колдонуучу автоматтык түрдө admin ролун алат.",
    navAssignments: "Тапшырмалар",
    navLeaderboard: "Рейтинг",
    navManage: "Курсту башкаруу",
    navPortfolio: "Портфолио",
    newAssignmentTitle: "Жаңы тапшырма",
    titleLabel: "Аталышы",
    groupLabel: "Тайпа",
    maxScoreLabel: "Макс. упай",
    deadlineLabel: "Мөөнөтү (милдеттүү эмес)",
    descLabel: "Сүрөттөмө / шарттары",
    publishBtn: "Тапшырманы жарыялоо",
    assignmentsListTitle: "Тапшырмалар тизмеси",
    allGroups: "Бардык тайпалар",
    noGroups: "Тайпалар жок",
    noAvailableGroups: "Жеткиликтүү тайпалар жок",
    noGroupBanner: "Сиз азырынча эч бир тайпага кошула элексиз. Администратордон тайпага кошууну сураныңыз.",
    assignmentPublished: "Тапшырма жарыяланды",
    noAssignments: "Азырынча тапшырмалар жок.",
    noDeadline: "Мөөнөтү чектелген эмес",
    deadlinePrefix: "Мөөнөтү",
    deadlineExpired: "Мөөнөтү өтүп кетти",
    remainingPrefix: "Калды",
    maxScoreBadge: "Макс. упай",
    groupPrefix: "Тайпа",
    submitPlaceholder: "GitHub шилтемеси же жооп тексти...",
    submitBtn: "Ишти тапшыруу",
    workSubmitted: "Иш жөнөтүлдү",
    showSubmissions: "Тапшырылган иштер",
    noSubmissions: "Азырынча тапшырылган иштер жок.",
    studentPrefix: "Студент",
    gradedBadge: "Баасы",
    ungradedBadge: "Текшериле элек",
    scorePlaceholder: "Упай",
    feedbackPlaceholder: "Окутуучунун пикири",
    saveScoreBtn: "Упайды сактоо",
    scoreSaved: "Баа сакталды",
    leaderboardTitle: "Лидерлер тактасы",
    selectGroupHint: "Тайпаны тандаңыз же тайпага кошулууну күтүңүз.",
    noStudentsInGroup: "Бул тайпада азырынча студенттер жок.",
    thStudent: "Студент",
    thTotalScore: "Жалпы упай",
    createGroupTitle: "Тайпа түзүү",
    groupNameLabel: "Тайпанын аталышы",
    createGroupBtn: "Тайпа түзүү",
    groupCreated: "Тайпа түзүлдү",
    existingGroupsTitle: "Учурдагы тайпалар",
    usersTitle: "Колдонуучулар",
    saveBtn: "Сактоо",
    userUpdated: "Текшерилди: колдонуучунун ролу жана тайпасы жаңыртылды",
    checkSimilarityBtn: "Анти-көчүрмө",
    nextUngradedBtn: "Кийинки текшерилбеген",
    noUngradedLeft: "Бардык тапшырылган иштер текшерилди!",
    similarityTitle: "Окшош тапшырылган иштер",
    noSimilarFound: "Шектүү окшоштуктар табылган жок.",
    matchPrefix: "Дал келүү",
    subPrefix: "Тапшыруу",
    maxMatchBadge: "Окшоштук",
    qaBtn: "Суроо-жооп (Q&A)",
    qaTitle: "Тапшырма боюнча суроолор",
    qaEmpty: "Азырынча суроолор жок. Биринчи болуп суроо бериңиз!",
    qaAskPlaceholder: "Тапшырма боюнча суроо жазыңыз...",
    qaAskBtn: "Суроо берүү",
    qaSent: "Суроо жөнөтүлдү",
    qaAnswerPlaceholder: "Жооп жазыңыз...",
    qaAnswerBtn: "Жооп берүү",
    qaBestBadge: "Эң мыкты жооп",
    qaPinBestLabel: "«Эң мыкты жооп» кылып бекитүү",
    qaAnswered: "Жооп сакталды",
    portfolioTitle: "Студенттин прогресс күндөлүгү / Портфолио",
    exportReportBtn: "Отчётту жүктөө (.md)",
    metricSubmissions: "Тапшырылган иштер",
    metricGraded: "Бааланганы",
    metricTotalScore: "Жалпы упай",
    metricAvgPct: "Орточо көрсөткүч",
    portfolioEmpty: "Сизде азырынча тапшырылган иштер жок.",
    autoCheckBtn: "Автотекшерүү",
    autoCheckHintBadge: "Болжолдуу упай",
  },
  ru: {
    brandSubtitle: "Окуу борбору · Учебная платформа",
    themeDark: "Тёмная",
    themeLight: "Светлая",
    logout: "Выйти",
    accountSettingsBtn: "Настройки аккаунта",
    accountSettingsTitle: "Настройки аккаунта",
    tabLogin: "Вход",
    tabRegister: "Регистрация",
    emailLabel: "Email",
    passwordLabel: "Пароль",
    roleSelectLabel: "Роль",
    roleStudentOpt: "Студент (student)",
    roleTeacherOpt: "Преподаватель (teacher)",
    groupSelectLabel: "Доступ к группе",
    noGroupOption: "Без группы",
    forgotPasswordBtn: "Забыли пароль?",
    resetTitle: "Восстановление пароля",
    sendCodeBtn: "Получить код",
    resetCodeLabel: "Код подтверждения",
    newPasswordLabel: "Новый пароль (от 6 символов)",
    saveNewPasswordBtn: "Сменить пароль",
    codeSentMsg: "Код сформирован (действует 15 мин). Код: ",
    passwordResetSuccess: "Пароль обновлён. Теперь войдите с новым паролем.",
    loginBtn: "Войти",
    fullNameLabel: "Имя и фамилия",
    passwordMinLabel: "Пароль (от 6 символов)",
    registerBtn: "Создать аккаунт",
    firstUserHint: "Первый зарегистрированный пользователь автоматически получает роль admin.",
    navAssignments: "Задания",
    navLeaderboard: "Рейтинг",
    navManage: "Управление курсом",
    navPortfolio: "Портфолио",
    newAssignmentTitle: "Новое задание",
    titleLabel: "Название",
    groupLabel: "Группа",
    maxScoreLabel: "Макс. балл",
    deadlineLabel: "Дедлайн (необязательно)",
    descLabel: "Описание / условия",
    publishBtn: "Опубликовать задание",
    assignmentsListTitle: "Список заданий",
    allGroups: "Все группы",
    noGroups: "Нет групп",
    noAvailableGroups: "Нет доступных групп",
    noGroupBanner: "Ты пока не прикреплён ни к одной группе. Попроси администратора добавить тебя в группу.",
    assignmentPublished: "Задание опубликовано",
    noAssignments: "Заданий пока нет.",
    noDeadline: "Без дедлайна",
    deadlinePrefix: "Дедлайн",
    deadlineExpired: "Дедлайн прошёл",
    remainingPrefix: "Осталось",
    maxScoreBadge: "Макс. балл",
    groupPrefix: "Группа",
    submitPlaceholder: "Ссылка на GitHub или текст ответа...",
    submitBtn: "Сдать работу",
    workSubmitted: "Работа отправлена",
    showSubmissions: "Показать сдачи",
    noSubmissions: "Сданных работ пока нет.",
    studentPrefix: "Студент",
    gradedBadge: "Оценка",
    ungradedBadge: "Не проверено",
    scorePlaceholder: "Балл",
    feedbackPlaceholder: "Комментарий преподавателя",
    saveScoreBtn: "Сохранить балл",
    scoreSaved: "Оценка сохранена",
    leaderboardTitle: "Таблица лидеров",
    selectGroupHint: "Выберите группу или дождитесь назначения в группу.",
    noStudentsInGroup: "В этой группе пока нет студентов.",
    thStudent: "Студент",
    thTotalScore: "Сумма баллов",
    createGroupTitle: "Создать группу",
    groupNameLabel: "Название группы",
    createGroupBtn: "Создать группу",
    groupCreated: "Группа создана",
    existingGroupsTitle: "Существующие группы",
    usersTitle: "Пользователи",
    saveBtn: "Сохранить",
    userUpdated: "Проверка успешна: роль и группа пользователя обновлены",
    checkSimilarityBtn: "Анти-копипаст",
    nextUngradedBtn: "След. непроверенная",
    noUngradedLeft: "Все сданные работы уже проверены!",
    similarityTitle: "Подозрительно похожие сдачи",
    noSimilarFound: "Подозрительных совпадений не найдено.",
    matchPrefix: "Совпадение",
    subPrefix: "Сдача",
    maxMatchBadge: "Сходство",
    qaBtn: "Вопросы (Q&A)",
    qaTitle: "Доска вопросов по заданию",
    qaEmpty: "Вопросов пока нет. Задай первый вопрос по условию!",
    qaAskPlaceholder: "Напиши вопрос по заданию...",
    qaAskBtn: "Задать вопрос",
    qaSent: "Вопрос отправлен",
    qaAnswerPlaceholder: "Напиши ответ...",
    qaAnswerBtn: "Ответить",
    qaBestBadge: "Лучший ответ",
    qaPinBestLabel: "Закрепить как «Лучший ответ»",
    qaAnswered: "Ответ сохранён",
    portfolioTitle: "Дневник прогресса / Портфолио",
    exportReportBtn: "Скачать отчёт (.md)",
    metricSubmissions: "Сдано работ",
    metricGraded: "Проверено",
    metricTotalScore: "Сумма баллов",
    metricAvgPct: "Средний %",
    portfolioEmpty: "Сданных работ пока нет.",
    autoCheckBtn: "Автопроверка",
    autoCheckHintBadge: "Подсказка балла",
  },
  en: {
    brandSubtitle: "Learning Center · Course Platform",
    themeDark: "Dark",
    themeLight: "Light",
    logout: "Log out",
    accountSettingsBtn: "Account Settings",
    accountSettingsTitle: "Account Settings",
    tabLogin: "Sign In",
    tabRegister: "Register",
    emailLabel: "Email",
    passwordLabel: "Password",
    roleSelectLabel: "Role",
    roleStudentOpt: "Student (student)",
    roleTeacherOpt: "Teacher (teacher)",
    groupSelectLabel: "Group access",
    noGroupOption: "No group",
    forgotPasswordBtn: "Forgot password?",
    resetTitle: "Password Recovery",
    sendCodeBtn: "Get code",
    resetCodeLabel: "Verification code",
    newPasswordLabel: "New password (min 6 chars)",
    saveNewPasswordBtn: "Reset password",
    codeSentMsg: "Reset code generated (valid 15 min). Code: ",
    passwordResetSuccess: "Password updated. You can now sign in with your new password.",
    loginBtn: "Sign In",
    fullNameLabel: "Full name",
    passwordMinLabel: "Password (min 6 chars)",
    registerBtn: "Create account",
    firstUserHint: "The first registered user automatically receives the admin role.",
    navAssignments: "Assignments",
    navLeaderboard: "Leaderboard",
    navManage: "Course Management",
    navPortfolio: "Portfolio",
    newAssignmentTitle: "New Assignment",
    titleLabel: "Title",
    groupLabel: "Group",
    maxScoreLabel: "Max score",
    deadlineLabel: "Deadline (optional)",
    descLabel: "Description / requirements",
    publishBtn: "Publish assignment",
    assignmentsListTitle: "Assignments",
    allGroups: "All groups",
    noGroups: "No groups",
    noAvailableGroups: "No available groups",
    noGroupBanner: "You are not assigned to any group yet. Ask an administrator to add you to a group.",
    assignmentPublished: "Assignment published",
    noAssignments: "No assignments yet.",
    noDeadline: "No deadline",
    deadlinePrefix: "Deadline",
    deadlineExpired: "Deadline passed",
    remainingPrefix: "Left",
    maxScoreBadge: "Max score",
    groupPrefix: "Group",
    submitPlaceholder: "GitHub link or answer text...",
    submitBtn: "Submit work",
    workSubmitted: "Work submitted",
    showSubmissions: "Show submissions",
    noSubmissions: "No submissions yet.",
    studentPrefix: "Student",
    gradedBadge: "Score",
    ungradedBadge: "Pending review",
    scorePlaceholder: "Score",
    feedbackPlaceholder: "Teacher feedback",
    saveScoreBtn: "Save score",
    scoreSaved: "Score saved",
    leaderboardTitle: "Leaderboard",
    selectGroupHint: "Select a group or wait to be assigned to one.",
    noStudentsInGroup: "No students in this group yet.",
    thStudent: "Student",
    thTotalScore: "Total score",
    createGroupTitle: "Create Group",
    groupNameLabel: "Group name",
    createGroupBtn: "Create group",
    groupCreated: "Group created",
    existingGroupsTitle: "Existing groups",
    usersTitle: "Users",
    saveBtn: "Save",
    userUpdated: "Verified: user role and group updated",
    checkSimilarityBtn: "Similarity Check",
    nextUngradedBtn: "Next ungraded",
    noUngradedLeft: "All submitted works are already graded!",
    similarityTitle: "Similar Submissions",
    noSimilarFound: "No suspicious matches found.",
    matchPrefix: "Match",
    subPrefix: "Submission",
    maxMatchBadge: "Similarity",
    qaBtn: "Q&A Board",
    qaTitle: "Assignment Q&A",
    qaEmpty: "No questions yet. Ask the first question about this task!",
    qaAskPlaceholder: "Ask a question about the assignment...",
    qaAskBtn: "Ask question",
    qaSent: "Question posted",
    qaAnswerPlaceholder: "Write an answer...",
    qaAnswerBtn: "Post answer",
    qaBestBadge: "Best answer",
    qaPinBestLabel: "Pin as «Best answer»",
    qaAnswered: "Answer saved",
    portfolioTitle: "Progress Diary / Portfolio",
    exportReportBtn: "Export Report (.md)",
    metricSubmissions: "Submissions",
    metricGraded: "Graded",
    metricTotalScore: "Total score",
    metricAvgPct: "Avg %",
    portfolioEmpty: "No submissions yet.",
    autoCheckBtn: "Auto-check",
    autoCheckHintBadge: "Suggested score",
  },
};

const state = {
  token: localStorage.getItem(TOKEN_KEY) || null,
  lang: localStorage.getItem(LANG_KEY) || "ru",
  theme: localStorage.getItem(THEME_KEY) || "light",
  user: null,
  groups: [],
  users: [],
  assignments: [],
  portfolio: null,
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ru[key] || key;
}

function getLocale() {
  if (state.lang === "ky") return "ky-KG";
  if (state.lang === "en") return "en-US";
  return "ru-RU";
}

const els = {
  gearBtn: document.getElementById("gearBtn"),
  gearDropdown: document.getElementById("gearDropdown"),
  gearMenuWrap: document.getElementById("gearMenuWrap"),
  topAccountSettingsBtn: document.getElementById("topAccountSettingsBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  themeIcon: document.getElementById("themeIcon"),
  themeLabel: document.getElementById("themeLabel"),
  userBar: document.getElementById("userBar"),
  userName: document.getElementById("userName"),
  userRole: document.getElementById("userRole"),
  logoutBtn: document.getElementById("logoutBtn"),
  authSection: document.getElementById("authSection"),
  tabLogin: document.getElementById("tabLogin"),
  tabRegister: document.getElementById("tabRegister"),
  loginForm: document.getElementById("loginForm"),
  toggleResetBtn: document.getElementById("toggleResetBtn"),
  resetPasswordPanel: document.getElementById("resetPasswordPanel"),
  requestCodeForm: document.getElementById("requestCodeForm"),
  resetEmailInput: document.getElementById("resetEmailInput"),
  confirmResetForm: document.getElementById("confirmResetForm"),
  registerForm: document.getElementById("registerForm"),
  regGroupSelect: document.getElementById("regGroupSelect"),
  authMessage: document.getElementById("authMessage"),
  dashboardSection: document.getElementById("dashboardSection"),
  globalNotice: document.getElementById("globalNotice"),
  navManageBtn: document.getElementById("navManageBtn"),
  exportPortfolioBtn: document.getElementById("exportPortfolioBtn"),
  teacherCreateAssignmentCard: document.getElementById("teacherCreateAssignmentCard"),
  createAssignmentForm: document.getElementById("createAssignmentForm"),
  assignmentGroupSelect: document.getElementById("assignmentGroupSelect"),
  teacherGroupFilterWrap: document.getElementById("teacherGroupFilterWrap"),
  filterGroupSelect: document.getElementById("filterGroupSelect"),
  assignmentsList: document.getElementById("assignmentsList"),
  leaderboardGroupSelect: document.getElementById("leaderboardGroupSelect"),
  leaderboardTableWrap: document.getElementById("leaderboardTableWrap"),
  adminGroupCard: document.getElementById("adminGroupCard"),
  createGroupForm: document.getElementById("createGroupForm"),
  groupsList: document.getElementById("groupsList"),
  usersList: document.getElementById("usersList"),
};

function closeGearDropdown() {
  els.gearDropdown?.classList.add("hidden");
}

els.gearBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  els.gearDropdown?.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (els.gearMenuWrap && !els.gearMenuWrap.contains(e.target)) {
    closeGearDropdown();
  }
});

els.topAccountSettingsBtn?.addEventListener("click", () => {
  closeGearDropdown();
  if (!state.user) return;
  activateView("accountSettingsView");
});

function activateView(viewId) {
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === viewId);
  });
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  document.getElementById(viewId)?.classList.remove("hidden");

  if (viewId === "leaderboardView") {
    loadLeaderboard();
  } else if (viewId === "manageView") {
    loadManageData();
  } else if (viewId === "portfolioView") {
    loadPortfolio();
  } else if (viewId === "accountSettingsView") {
    renderAccountSettings();
  }
}

function applyTheme() {
  const isDark = state.theme === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    if (els.themeIcon) els.themeIcon.textContent = "☀️";
    if (els.themeLabel) els.themeLabel.textContent = t("themeLight");
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (els.themeIcon) els.themeIcon.textContent = "🌙";
    if (els.themeLabel) els.themeLabel.textContent = t("themeDark");
  }
}

els.themeToggleBtn?.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, state.theme);
  applyTheme();
});

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  applyTheme();
  updateDeadlineTimers();

  if (state.user) {
    populateGroupSelects();
    renderAssignments();
    loadLeaderboard();
    renderAccountSettings();
    if (state.portfolio) renderPortfolio();
    if (!state.user.group_id && state.user.role === "student") {
      showAlert(els.globalNotice, t("noGroupBanner"), "info");
    }
    if (state.groups.length) renderGroups();
    if (state.users.length) renderUsers();
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem(LANG_KEY, state.lang);
    applyTranslations();
  });
});

function escapeHtml(text = "") {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function showAlert(el, msg, type = "info") {
  if (!el) return;
  el.textContent = msg;
  el.className = `alert ${type === "error" ? "error" : type === "success" ? "success" : ""}`;
  el.classList.remove("hidden");
}

function hideAlert(el) {
  if (!el) return;
  el.classList.add("hidden");
  el.textContent = "";
}

async function api(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (state.token && !options.skipAuth) {
    headers["Authorization"] = `Bearer ${state.token}`;
  }
  if (options.body && !(options.body instanceof URLSearchParams) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(path, { ...options, headers });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    const detail = data && data.detail ? data.detail : `HTTP ${res.status}`;
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return data;
}

function setToken(token) {
  state.token = token;
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function loadPublicGroupsForRegister() {
  if (!els.regGroupSelect || state.token) return;
  try {
    const list = await api("/groups", { skipAuth: true });
    if (Array.isArray(list) && list.length) {
      els.regGroupSelect.innerHTML =
        `<option value="">${t("noGroupOption")}</option>` +
        list.map((g) => `<option value="${g.id}">${escapeHtml(g.name)} (#${g.id})</option>`).join("");
    }
  } catch {
    // группа для регистрации может назначаться администратором
  }
}

function renderAccountSettings() {
  const box = document.getElementById("accountSettingsContent");
  if (!box || !state.user) return;
  const grpText = state.user.group_id ? `${t("groupPrefix")} #${state.user.group_id}` : t("noGroupOption");
  box.innerHTML = `
    <div class="item-box">
      <div class="item-top">
        <div>
          <strong>${escapeHtml(state.user.full_name)}</strong>
          <div class="hint">${escapeHtml(state.user.email)}</div>
        </div>
        <div class="inline-controls" style="margin-top:0;">
          <span class="badge ok">${escapeHtml(state.user.role)}</span>
          <span class="badge">${escapeHtml(grpText)}</span>
        </div>
      </div>
    </div>
  `;
}

els.tabLogin?.addEventListener("click", () => {
  els.tabLogin.classList.add("active");
  els.tabRegister?.classList.remove("active");
  els.loginForm?.classList.remove("hidden");
  els.registerForm?.classList.add("hidden");
  hideAlert(els.authMessage);
});

els.tabRegister?.addEventListener("click", () => {
  els.tabRegister.classList.add("active");
  els.tabLogin?.classList.remove("active");
  els.registerForm?.classList.remove("hidden");
  els.loginForm?.classList.add("hidden");
  els.resetPasswordPanel?.classList.add("hidden");
  hideAlert(els.authMessage);
  loadPublicGroupsForRegister();
});

els.toggleResetBtn?.addEventListener("click", () => {
  els.resetPasswordPanel?.classList.toggle("hidden");
  hideAlert(els.authMessage);
  const loginEmail = els.loginForm ? new FormData(els.loginForm).get("username") : "";
  if (loginEmail && els.resetEmailInput && !els.resetEmailInput.value) {
    els.resetEmailInput.value = loginEmail;
  }
});

els.requestCodeForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.authMessage);
  const email = new FormData(els.requestCodeForm).get("email");
  try {
    const res = await api("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email }),
      skipAuth: true,
    });
    const suffix = res.dev_code ? `${t("codeSentMsg")}${res.dev_code}` : res.message;
    showAlert(els.authMessage, suffix, "success");
  } catch (err) {
    showAlert(els.authMessage, err.message, "error");
  }
});

els.confirmResetForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.authMessage);
  const fd = new FormData(els.confirmResetForm);
  const payload = {
    email: els.resetEmailInput?.value || "",
    code: fd.get("code"),
    new_password: fd.get("new_password"),
  };

  try {
    await api("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuth: true,
    });
    els.confirmResetForm.reset();
    els.resetPasswordPanel?.classList.add("hidden");
    showAlert(els.authMessage, t("passwordResetSuccess"), "success");
  } catch (err) {
    showAlert(els.authMessage, err.message, "error");
  }
});

els.loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.authMessage);
  const fd = new FormData(els.loginForm);
  const body = new URLSearchParams();
  body.append("username", fd.get("username"));
  body.append("password", fd.get("password"));

  try {
    const data = await api("/auth/login", {
      method: "POST",
      body,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      skipAuth: true,
    });
    setToken(data.access_token);
    await initDashboard();
  } catch (err) {
    showAlert(els.authMessage, err.message, "error");
  }
});

els.registerForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.authMessage);
  const fd = new FormData(els.registerForm);
  const rawGroup = fd.get("group_id");
  const payload = {
    full_name: fd.get("full_name"),
    email: fd.get("email"),
    password: fd.get("password"),
    role: fd.get("role") || "student",
    group_id: rawGroup ? Number(rawGroup) : null,
  };

  try {
    await api("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuth: true,
    });
    const loginBody = new URLSearchParams();
    loginBody.append("username", payload.email);
    loginBody.append("password", payload.password);
    const data = await api("/auth/login", {
      method: "POST",
      body: loginBody,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      skipAuth: true,
    });
    setToken(data.access_token);
    await initDashboard();
  } catch (err) {
    showAlert(els.authMessage, err.message, "error");
  }
});

els.logoutBtn?.addEventListener("click", () => {
  closeGearDropdown();
  setToken(null);
  state.user = null;
  state.portfolio = null;
  els.userBar?.classList.add("hidden");
  els.logoutBtn?.classList.add("hidden");
  els.dashboardSection?.classList.add("hidden");
  els.authSection?.classList.remove("hidden");
  els.loginForm?.reset();
});

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activateView(btn.dataset.view);
  });
});

els.exportPortfolioBtn?.addEventListener("click", downloadPortfolioMarkdown);

async function initDashboard() {
  state.user = await api("/auth/me");
  els.authSection?.classList.add("hidden");
  els.dashboardSection?.classList.remove("hidden");
  els.userBar?.classList.remove("hidden");
  els.logoutBtn?.classList.remove("hidden");
  if (els.userName) els.userName.textContent = state.user.full_name;
  if (els.userRole) els.userRole.textContent = state.user.role;
  hideAlert(els.globalNotice);

  const isStaff = state.user.role === "teacher" || state.user.role === "admin";
  const isAdmin = state.user.role === "admin";

  els.teacherCreateAssignmentCard?.classList.toggle("hidden", !isStaff);
  els.teacherGroupFilterWrap?.classList.toggle("hidden", !isStaff);
  els.navManageBtn?.classList.toggle("hidden", !isStaff);
  els.adminGroupCard?.classList.toggle("hidden", !isAdmin);

  if (isStaff) {
    state.groups = await api("/groups");
    populateGroupSelects();
  } else if (state.user.group_id) {
    state.groups = [{ id: state.user.group_id, name: `${t("groupPrefix")} #${state.user.group_id}` }];
    populateGroupSelects();
  } else {
    state.groups = [];
    populateGroupSelects();
    showAlert(els.globalNotice, t("noGroupBanner"), "info");
  }

  renderAccountSettings();
  await loadAssignments();
  await loadLeaderboard();
}

function populateGroupSelects() {
  const prevFilter = els.filterGroupSelect?.value || "";
  const prevBoard = els.leaderboardGroupSelect?.value || "";

  const optionsHtml = state.groups
    .map((g) => `<option value="${g.id}">${escapeHtml(g.name)} (#${g.id})</option>`)
    .join("");

  if (els.assignmentGroupSelect) {
    els.assignmentGroupSelect.innerHTML = optionsHtml || `<option value="">${t("noGroups")}</option>`;
  }
  if (els.filterGroupSelect) {
    els.filterGroupSelect.innerHTML = `<option value="">${t("allGroups")}</option>${optionsHtml}`;
  }
  if (els.leaderboardGroupSelect) {
    els.leaderboardGroupSelect.innerHTML = optionsHtml || `<option value="">${t("noAvailableGroups")}</option>`;
  }

  if (prevFilter && els.filterGroupSelect) els.filterGroupSelect.value = prevFilter;
  if (prevBoard && els.leaderboardGroupSelect) els.leaderboardGroupSelect.value = prevBoard;
}

els.filterGroupSelect?.addEventListener("change", () => loadAssignments());
els.leaderboardGroupSelect?.addEventListener("change", () => loadLeaderboard());

els.createAssignmentForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.globalNotice);
  const fd = new FormData(els.createAssignmentForm);
  const deadlineVal = fd.get("deadline");
  const payload = {
    title: fd.get("title"),
    description: fd.get("description"),
    max_score: Number(fd.get("max_score")),
    group_id: Number(fd.get("group_id")),
    deadline: deadlineVal ? new Date(deadlineVal).toISOString() : null,
  };

  try {
    await api("/assignments", { method: "POST", body: JSON.stringify(payload) });
    els.createAssignmentForm.reset();
    showAlert(els.globalNotice, t("assignmentPublished"), "success");
    await loadAssignments();
  } catch (err) {
    showAlert(els.globalNotice, err.message, "error");
  }
});

async function loadAssignments() {
  if (!state.user || !els.assignmentsList) return;
  const isStaff = state.user.role === "teacher" || state.user.role === "admin";
  const query = isStaff && els.filterGroupSelect?.value ? `?group_id=${els.filterGroupSelect.value}` : "";
  state.assignments = await api(`/assignments${query}`);
  renderAssignments();
}

function formatCountdown(deadlineIso) {
  const target = new Date(deadlineIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target)) return { text: "", cls: "" };
  if (diff <= 0) {
    return { text: t("deadlineExpired"), cls: "expired" };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  parts.push(`${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`);

  return {
    text: `${t("remainingPrefix")}: ${parts.join(" ")}`,
    cls: diff < 24 * 3600 * 1000 ? "soon" : "",
  };
}

function updateDeadlineTimers() {
  document.querySelectorAll(".deadline-timer[data-deadline]").forEach((el) => {
    const info = formatCountdown(el.dataset.deadline);
    el.textContent = info.text;
    el.className = `deadline-timer ${info.cls}`;
  });
}

setInterval(updateDeadlineTimers, 1000);

function renderAssignments() {
  if (!els.assignmentsList || !state.user) return;
  if (!state.assignments.length) {
    els.assignmentsList.innerHTML = `<p class="hint">${t("noAssignments")}</p>`;
    return;
  }

  const isStaff = state.user.role === "teacher" || state.user.role === "admin";
  els.assignmentsList.innerHTML = state.assignments
    .map((a) => {
      const deadlineText = a.deadline
        ? `${t("deadlinePrefix")}: ${new Date(a.deadline).toLocaleString(getLocale())}`
        : t("noDeadline");

      const timerHtml = a.deadline
        ? `<span class="deadline-timer" data-deadline="${escapeHtml(a.deadline)}"></span>`
        : "";

      const studentBox =
        state.user.role === "student"
          ? `
          <form class="inline-controls submit-form" data-id="${a.id}">
            <input type="text" name="content" required placeholder="${escapeHtml(t("submitPlaceholder"))}" />
            <button type="submit" class="btn btn-green btn-sm">${t("submitBtn")}</button>
          </form>
        `
          : "";

      const staffBox = isStaff
        ? `
          <div class="inline-controls">
            <button type="button" class="btn btn-ghost btn-sm toggle-subs-btn" data-id="${a.id}" data-max="${a.max_score}">
              ${t("showSubmissions")}
            </button>
            <button type="button" class="btn btn-ghost btn-sm next-ungraded-btn" data-id="${a.id}" data-max="${a.max_score}">
              ${t("nextUngradedBtn")}
            </button>
            <button type="button" class="btn btn-ghost btn-sm similarity-btn" data-id="${a.id}">
              ${t("checkSimilarityBtn")}
            </button>
          </div>
          <div id="sim-${a.id}" class="hidden" style="margin-top: 10px;"></div>
          <div id="subs-${a.id}" class="stack hidden" style="margin-top: 12px;"></div>
        `
        : "";

      const qaBox = `
        <div class="inline-controls" style="margin-top: 10px;">
          <button type="button" class="btn btn-ghost btn-sm toggle-qa-btn" data-id="${a.id}">
            ${t("qaBtn")}
          </button>
        </div>
        <div id="qa-${a.id}" class="item-box hidden" style="margin-top: 10px;"></div>
      `;

      return `
        <article class="item-box">
          <div class="item-top">
            <div>
              <h3 class="item-title">${escapeHtml(a.title)}</h3>
              <div class="item-meta">
                <span class="badge">${t("groupPrefix")} #${a.group_id}</span>
                <span class="badge ok">${t("maxScoreBadge")}: ${a.max_score}</span>
                <span>${escapeHtml(deadlineText)}</span>
                ${timerHtml}
              </div>
            </div>
          </div>
          <p style="margin: 10px 0 0; line-height: 1.5;">${escapeHtml(a.description)}</p>
          ${studentBox}
          ${staffBox}
          ${qaBox}
        </article>
      `;
    })
    .join("");

  updateDeadlineTimers();

  document.querySelectorAll(".submit-form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideAlert(els.globalNotice);
      const id = form.dataset.id;
      const content = new FormData(form).get("content");
      try {
        await api(`/assignments/${id}/submit`, {
          method: "POST",
          body: JSON.stringify({ content }),
        });
        form.reset();
        showAlert(els.globalNotice, t("workSubmitted"), "success");
      } catch (err) {
        showAlert(els.globalNotice, err.message, "error");
      }
    });
  });

  document.querySelectorAll(".toggle-subs-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const maxScore = Number(btn.dataset.max);
      const wrap = document.getElementById(`subs-${id}`);
      if (!wrap) return;
      if (!wrap.classList.contains("hidden")) {
        wrap.classList.add("hidden");
        return;
      }
      await renderSubmissions(id, maxScore, wrap);
      wrap.classList.remove("hidden");
    });
  });

  document.querySelectorAll(".next-ungraded-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      hideAlert(els.globalNotice);
      const id = btn.dataset.id;
      const maxScore = Number(btn.dataset.max);
      const wrap = document.getElementById(`subs-${id}`);
      if (!wrap) return;
      await renderSubmissions(id, maxScore, wrap, {}, true);
      wrap.classList.remove("hidden");
    });
  });

  document.querySelectorAll(".similarity-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      hideAlert(els.globalNotice);
      const id = btn.dataset.id;
      const simWrap = document.getElementById(`sim-${id}`);
      if (!simWrap) return;
      if (!simWrap.classList.contains("hidden")) {
        simWrap.classList.add("hidden");
        return;
      }
      try {
        const report = await api(`/assignments/${id}/similarity?threshold=60`);
        if (!report.pairs.length) {
          simWrap.innerHTML = `<div class="similarity-box"><p style="margin:0;">${t("noSimilarFound")}</p></div>`;
        } else {
          const rowsHtml = report.pairs
            .map(
              (p) =>
                `<li><b>${t("matchPrefix")} ${p.similarity}%</b>: ${t("subPrefix")} #${p.submission_a_id} (${t("studentPrefix")} #${p.student_a_id}) ↔ ${t("subPrefix")} #${p.submission_b_id} (${t("studentPrefix")} #${p.student_b_id})</li>`
            )
            .join("");
          simWrap.innerHTML = `
            <div class="similarity-box">
              <h4>${t("similarityTitle")}</h4>
              <ul class="simple-list">${rowsHtml}</ul>
            </div>
          `;
        }
        simWrap.classList.remove("hidden");
        const subsWrap = document.getElementById(`subs-${id}`);
        if (subsWrap && !subsWrap.classList.contains("hidden")) {
          const maxScore = Number(
            document.querySelector(`.toggle-subs-btn[data-id="${id}"]`)?.dataset.max || 100
          );
          await renderSubmissions(id, maxScore, subsWrap, report.max_by_submission || {});
        }
      } catch (err) {
        showAlert(els.globalNotice, err.message, "error");
      }
    });
  });

  document.querySelectorAll(".toggle-qa-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      const qaWrap = document.getElementById(`qa-${id}`);
      if (!qaWrap) return;
      if (!qaWrap.classList.contains("hidden")) {
        qaWrap.classList.add("hidden");
        return;
      }
      await renderQaBoard(id, qaWrap);
      qaWrap.classList.remove("hidden");
    });
  });
}

async function renderQaBoard(assignmentId, wrap) {
  const isStaff = state.user.role === "teacher" || state.user.role === "admin";
  try {
    const items = await api(`/assignments/${assignmentId}/questions`);
    const listHtml = items.length
      ? items
          .map((q) => {
            const bestBadge = q.is_best ? `<span class="badge ok">${t("qaBestBadge")}</span>` : "";
            const answerBlock = q.answer_text
              ? `<p style="margin:8px 0 0; padding:8px 10px; border-radius:8px; background:rgba(56,212,0,0.08);"><b>${t("qaAnswerBtn")}:</b> ${escapeHtml(q.answer_text)}</p>`
              : "";
            const staffReplyForm = isStaff
              ? `
                <form class="inline-controls qa-answer-form" data-qid="${q.id}" style="margin-top:8px;">
                  <input type="text" name="answer_text" value="${escapeHtml(q.answer_text || "")}" required placeholder="${escapeHtml(t("qaAnswerPlaceholder"))}" />
                  <label style="display:flex; align-items:center; gap:6px; font-size:12px;">
                    <input type="checkbox" name="is_best" ${q.is_best ? "checked" : ""} />
                    <span>${t("qaPinBestLabel")}</span>
                  </label>
                  <button type="submit" class="btn btn-primary btn-sm">${t("qaAnswerBtn")}</button>
                </form>
              `
              : "";

            return `
              <div class="item-box" style="margin-bottom:8px;">
                <div class="item-top">
                  <div>
                    <strong>${escapeHtml(q.author_name)}</strong> · <span class="hint">${new Date(q.created_at).toLocaleString(getLocale())}</span>
                    <p style="margin:6px 0 0;">${escapeHtml(q.question_text)}</p>
                  </div>
                  ${bestBadge}
                </div>
                ${answerBlock}
                ${staffReplyForm}
              </div>
            `;
          })
          .join("")
      : `<p class="hint">${t("qaEmpty")}</p>`;

    wrap.innerHTML = `
      <h4 style="margin:0 0 10px;">${t("qaTitle")}</h4>
      <form class="inline-controls qa-ask-form" style="margin-bottom:12px;">
        <input type="text" name="question_text" required placeholder="${escapeHtml(t("qaAskPlaceholder"))}" />
        <button type="submit" class="btn btn-green btn-sm">${t("qaAskBtn")}</button>
      </form>
      <div>${listHtml}</div>
    `;

    wrap.querySelector(".qa-ask-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      hideAlert(els.globalNotice);
      const question_text = new FormData(e.currentTarget).get("question_text");
      try {
        await api(`/assignments/${assignmentId}/questions`, {
          method: "POST",
          body: JSON.stringify({ question_text }),
        });
        showAlert(els.globalNotice, t("qaSent"), "success");
        await renderQaBoard(assignmentId, wrap);
      } catch (err) {
        showAlert(els.globalNotice, err.message, "error");
      }
    });

    wrap.querySelectorAll(".qa-answer-form").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        hideAlert(els.globalNotice);
        const qid = form.dataset.qid;
        const fd = new FormData(form);
        const payload = {
          answer_text: fd.get("answer_text"),
          is_best: Boolean(fd.get("is_best")),
        };
        try {
          await api(`/questions/${qid}/answer`, {
            method: "POST",
            body: JSON.stringify(payload),
          });
          showAlert(els.globalNotice, t("qaAnswered"), "success");
          await renderQaBoard(assignmentId, wrap);
        } catch (err) {
          showAlert(els.globalNotice, err.message, "error");
        }
      });
    });
  } catch (err) {
    wrap.innerHTML = `<p class="alert error">${escapeHtml(err.message)}</p>`;
  }
}

async function loadPortfolio() {
  const box = document.getElementById("portfolioContent");
  if (!box) return;
  try {
    state.portfolio = await api("/me/portfolio");
    renderPortfolio();
  } catch (err) {
    box.innerHTML = `<p class="alert error">${escapeHtml(err.message)}</p>`;
  }
}

function renderPortfolio() {
  const box = document.getElementById("portfolioContent");
  const p = state.portfolio;
  if (!box || !p) return;

  const cardsHtml = `
    <div class="inline-controls" style="margin-bottom:14px;">
      <span class="badge">${t("metricSubmissions")}: ${p.total_submissions}</span>
      <span class="badge">${t("metricGraded")}: ${p.graded_count}</span>
      <span class="badge ok">${t("metricTotalScore")}: ${p.total_score}</span>
      <span class="badge ok">${t("metricAvgPct")}: ${p.average_percentage}%</span>
    </div>
  `;

  if (!p.items.length) {
    box.innerHTML = `${cardsHtml}<p class="hint">${t("portfolioEmpty")}</p>`;
    return;
  }

  const rowsHtml = p.items
    .map((item) => {
      const scoreBadge =
        item.score !== null
          ? `<span class="badge ok">${t("gradedBadge")}: ${item.score} / ${item.max_score}</span>`
          : `<span class="badge warn">${t("ungradedBadge")}</span>`;
      const fb = item.feedback ? `<p class="hint" style="margin:6px 0 0;">${escapeHtml(item.feedback)}</p>` : "";
      return `
        <div class="item-box" style="margin-bottom:8px;">
          <div class="item-top">
            <div>
              <strong>${escapeHtml(item.assignment_title)}</strong>
              <div class="hint">${new Date(item.submitted_at).toLocaleString(getLocale())}</div>
              ${fb}
            </div>
            ${scoreBadge}
          </div>
        </div>
      `;
    })
    .join("");

  box.innerHTML = `${cardsHtml}<div>${rowsHtml}</div>`;
}

function downloadPortfolioMarkdown() {
  const p = state.portfolio;
  if (!p) return;

  const lines = [
    `# ${t("portfolioTitle")} — ${p.full_name}`,
    "",
    `- **Email:** ${p.email}`,
    `- **${t("metricSubmissions")}:** ${p.total_submissions}`,
    `- **${t("metricGraded")}:** ${p.graded_count}`,
    `- **${t("metricTotalScore")}:** ${p.total_score}`,
    `- **${t("metricAvgPct")}:** ${p.average_percentage}%`,
    "",
    "## Works",
    ...p.items.map((item) => {
      const scoreStr = item.score !== null ? `${item.score}/${item.max_score}` : t("ungradedBadge");
      const fbStr = item.feedback ? ` — ${item.feedback}` : "";
      return `- **${item.assignment_title}**: ${scoreStr}${fbStr}`;
    }),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `itadis-portfolio-${p.student_id}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

async function renderSubmissions(assignmentId, maxScore, wrap, maxBySub = {}, focusNextUngraded = false) {
  try {
    const subs = await api(`/assignments/${assignmentId}/submissions`);
    if (!subs.length) {
      wrap.innerHTML = `<p class="hint">${t("noSubmissions")}</p>`;
      return;
    }

    wrap.innerHTML = subs
      .map((s) => {
        const gradedBadge =
          s.score !== null
            ? `<span class="badge ok">${t("gradedBadge")}: ${s.score} / ${maxScore}</span>`
            : `<span class="badge warn">${t("ungradedBadge")}</span>`;

        const simVal = maxBySub[s.id];
        const simBadge =
          typeof simVal === "number" && simVal >= 60
            ? `<span class="badge danger">${t("maxMatchBadge")}: ${simVal}%</span>`
            : "";

        return `
          <div class="item-box" data-sub-card="${s.id}" data-graded="${s.score !== null ? "1" : "0"}">
            <div class="item-top">
              <div>
                <strong>${t("studentPrefix")} #${s.student_id}</strong> · <span class="hint">${new Date(s.submitted_at).toLocaleString(getLocale())}</span>
                <p style="margin: 6px 0;">${escapeHtml(s.content)}</p>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                ${simBadge}
                ${gradedBadge}
                <button type="button" class="btn btn-ghost btn-sm autocheck-btn" data-sub-id="${s.id}">${t("autoCheckBtn")}</button>
              </div>
            </div>
            <div id="ac-${s.id}" class="hidden" style="margin-top:8px;"></div>
            <form class="inline-controls grade-form" data-sub-id="${s.id}" data-max="${maxScore}">
              <input type="number" name="score" min="0" max="${maxScore}" value="${s.score ?? ""}" placeholder="${t("scorePlaceholder")} (0..${maxScore})" required />
              <input type="text" name="feedback" value="${escapeHtml(s.feedback || "")}" placeholder="${escapeHtml(t("feedbackPlaceholder"))}" />
              <button type="submit" class="btn btn-primary btn-sm">${t("saveScoreBtn")}</button>
            </form>
          </div>
        `;
      })
      .join("");

    wrap.querySelectorAll(".autocheck-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const subId = btn.dataset.subId;
        const box = document.getElementById(`ac-${subId}`);
        if (!box) return;
        if (!box.classList.contains("hidden")) {
          box.classList.add("hidden");
          return;
        }
        try {
          const res = await api(`/submissions/${subId}/autocheck`);
          const itemsHtml = res.checks
            .map(
              (c) =>
                `<li><span class="badge ${c.passed ? "ok" : "danger"}">${c.passed ? "✓" : "✕"}</span> ${escapeHtml(c.detail)}</li>`
            )
            .join("");
          box.innerHTML = `
            <div class="item-box" style="padding:10px 12px;">
              <div class="item-top" style="margin-bottom:6px;">
                <strong>${t("autoCheckBtn")}: ${res.passed_count}/${res.total_count}</strong>
                <span class="badge ok">${t("autoCheckHintBadge")}: ${res.score_hint} / ${maxScore}</span>
              </div>
              <ul class="simple-list">${itemsHtml}</ul>
            </div>
          `;
          box.classList.remove("hidden");
        } catch (err) {
          box.innerHTML = `<p class="alert error">${escapeHtml(err.message)}</p>`;
          box.classList.remove("hidden");
        }
      });
    });

    if (focusNextUngraded) {
      const nextCard = wrap.querySelector('[data-graded="0"]');
      if (!nextCard) {
        showAlert(els.globalNotice, t("noUngradedLeft"), "success");
      } else {
        nextCard.scrollIntoView({ behavior: "smooth", block: "center" });
        nextCard.classList.add("focus-flash");
        setTimeout(() => nextCard.classList.remove("focus-flash"), 1600);
        const scoreInput = nextCard.querySelector('input[name="score"]');
        if (scoreInput) scoreInput.focus();
      }
    }

    wrap.querySelectorAll(".grade-form").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        hideAlert(els.globalNotice);
        const subId = form.dataset.subId;
        const fd = new FormData(form);
        const payload = {
          score: Number(fd.get("score")),
          feedback: fd.get("feedback") || null,
        };
        try {
          await api(`/submissions/${subId}/grade`, {
            method: "PATCH",
            body: JSON.stringify(payload),
          });
          showAlert(els.globalNotice, t("scoreSaved"), "success");
          await renderSubmissions(assignmentId, maxScore, wrap, maxBySub);
          await loadLeaderboard();
        } catch (err) {
          showAlert(els.globalNotice, err.message, "error");
        }
      });
    });
  } catch (err) {
    wrap.innerHTML = `<p class="alert error">${escapeHtml(err.message)}</p>`;
  }
}

async function loadLeaderboard() {
  if (!els.leaderboardTableWrap) return;
  const groupId = els.leaderboardGroupSelect?.value;
  if (!groupId) {
    els.leaderboardTableWrap.innerHTML = `<p class="hint">${t("selectGroupHint")}</p>`;
    return;
  }

  try {
    const rows = await api(`/groups/${groupId}/leaderboard`);
    if (!rows.length) {
      els.leaderboardTableWrap.innerHTML = `<p class="hint">${t("noStudentsInGroup")}</p>`;
      return;
    }

    els.leaderboardTableWrap.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>${t("thStudent")}</th>
            <th>${t("thTotalScore")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
            <tr>
              <td><b>${r.place}</b></td>
              <td>${escapeHtml(r.full_name)}</td>
              <td><span class="badge ok">${r.total_score}</span></td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;
  } catch (err) {
    els.leaderboardTableWrap.innerHTML = `<p class="hint">${escapeHtml(err.message)}</p>`;
  }
}

els.createGroupForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert(els.globalNotice);
  const name = new FormData(els.createGroupForm).get("name");
  try {
    await api("/groups", { method: "POST", body: JSON.stringify({ name }) });
    els.createGroupForm.reset();
    showAlert(els.globalNotice, t("groupCreated"), "success");
    state.groups = await api("/groups");
    populateGroupSelects();
    renderGroups();
    renderUsers();
  } catch (err) {
    showAlert(els.globalNotice, err.message, "error");
  }
});

async function loadManageData() {
  try {
    if (state.user?.role === "admin") {
      state.groups = await api("/groups");
      populateGroupSelects();
      renderGroups();
    }
    state.users = await api("/users");
    renderUsers();
  } catch (err) {
    showAlert(els.globalNotice, err.message, "error");
  }
}

function renderGroups() {
  if (!els.groupsList) return;
  els.groupsList.innerHTML = state.groups.length
    ? state.groups.map((g) => `<li><b>${escapeHtml(g.name)}</b> <span class="hint">(#${g.id})</span></li>`).join("")
    : `<li class="hint">${t("noGroups")}</li>`;
}

function renderUsers() {
  if (!els.usersList || !state.user) return;
  const canEdit = state.user.role === "admin";
  const groupOptions =
    `<option value="">${t("noGroupOption")}</option>` +
    state.groups.map((g) => `<option value="${g.id}">${escapeHtml(g.name)}</option>`).join("");

  els.usersList.innerHTML = state.users
    .map((u) => {
      if (!canEdit) {
        return `
          <div class="item-box">
            <strong>${escapeHtml(u.full_name)}</strong> <span class="hint">(${escapeHtml(u.email)})</span>
            <div class="item-meta" style="margin-top: 6px;">
              <span class="badge">${u.role}</span>
              <span class="badge">${u.group_id ? `${t("groupPrefix")} #${u.group_id}` : t("noGroupOption")}</span>
            </div>
          </div>
        `;
      }

      return `
        <form class="item-box user-edit-form" data-user-id="${u.id}">
          <div>
            <strong>${escapeHtml(u.full_name)}</strong> <span class="hint">(${escapeHtml(u.email)})</span>
          </div>
          <div class="inline-controls">
            <select name="role">
              <option value="student" ${u.role === "student" ? "selected" : ""}>student</option>
              <option value="teacher" ${u.role === "teacher" ? "selected" : ""}>teacher</option>
              <option value="admin" ${u.role === "admin" ? "selected" : ""}>admin</option>
            </select>
            <select name="group_id">
              ${groupOptions}
            </select>
            <button type="submit" class="btn btn-primary btn-sm">${t("saveBtn")}</button>
          </div>
        </form>
      `;
    })
    .join("");

  if (canEdit) {
    document.querySelectorAll(".user-edit-form").forEach((form) => {
      const uid = Number(form.dataset.userId);
      const userObj = state.users.find((x) => x.id === uid);
      if (userObj) {
        form.elements["group_id"].value = userObj.group_id ?? "";
      }

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        hideAlert(els.globalNotice);
        const fd = new FormData(form);
        const rawGroup = fd.get("group_id");
        const payload = {
          role: fd.get("role"),
          group_id: rawGroup ? Number(rawGroup) : null,
        };
        try {
          const updated = await api(`/users/${uid}`, {
            method: "PATCH",
            body: JSON.stringify(payload),
          });
          if (!updated || updated.role !== payload.role) {
            throw new Error("Role check failed");
          }
          showAlert(
            els.globalNotice,
            `${t("userUpdated")}: ${updated.full_name} -> ${updated.role} (${updated.group_id ? `${t("groupPrefix")} #${updated.group_id}` : t("noGroupOption")})`,
            "success"
          );
          await loadManageData();
        } catch (err) {
          showAlert(els.globalNotice, err.message, "error");
        }
      });
    });
  }
}

applyTranslations();

if (state.token) {
  initDashboard().catch(() => {
    setToken(null);
  });
} else {
  loadPublicGroupsForRegister();
}