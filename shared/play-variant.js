(() => {
  const variant = document.body.dataset.variant;
  const isB = variant === "b";
  const isC = variant === "c";
  if (!isB && !isC) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const icons = {
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>`,
    table: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M9 10v10"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    actions: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/></svg>`,
    userPlus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>`,
    logIn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/></svg>`,
    bye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    withdraw: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8 5 5"/><path d="m22 8-5 5"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    color: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    collapse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    report: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>`,
    printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
  };

  const variantState = {
    bSidebarPanel: "actions",
    bSidebarMode: "collapsible",
    bSidebarCollapsed: true,
    correction: null,
    actionPopover: null,
    prompt: null,
    skipReview: isC,
    cCardStandingsExpanded: false,
    entryTimer: null,
  };

  // ---------- Result notation & special menu (exactly 8 outcomes) ----------
  Object.keys(resultLabels).forEach((key) => delete resultLabels[key]);
  Object.assign(resultLabels, {
    "1-0": "1:0",
    "0-1": "0:1",
    "0.5-0.5": "½:½",
    "1K-0K": "+:−",
    "0K-1K": "−:+",
    "0K-0K": "−:−",
    "0-0.5": "0:½",
    "0.5-0": "½:0",
  });
  Object.assign(resultPointsMap, {
    "1-0": [1, 0],
    "0-1": [0, 1],
    "0.5-0.5": [0.5, 0.5],
    "1K-0K": [1, 0],
    "0K-1K": [0, 1],
    "0K-0K": [0, 0],
    "0-0.5": [0, 0.5],
    "0.5-0": [0.5, 0],
  });
  mainResults.splice(0, mainResults.length, "1-0", "0.5-0.5", "0-1");
  const variantResultOptions = [
    {
      code: "1-0",
      label: "Weiß gewinnt",
      description: "Ergebnis 1:0 – Weiß erhält 1 Punkt, Schwarz 0.",
    },
    {
      code: "0-1",
      label: "Schwarz gewinnt",
      description: "Ergebnis 0:1 – Schwarz erhält 1 Punkt, Weiß 0.",
    },
    {
      code: "0.5-0.5",
      label: "Remis",
      description: "Ergebnis ½:½ – beide erhalten ½ Punkt.",
    },
    {
      code: "1K-0K",
      label: "Schwarz nicht angetreten",
      description: "Ergebnis +:− – Weiß erhält 1 Punkt, Schwarz 0.",
    },
    {
      code: "0K-1K",
      label: "Weiß nicht angetreten",
      description: "Ergebnis −:+ – Schwarz erhält 1 Punkt, Weiß 0.",
    },
    {
      code: "0K-0K",
      label: "Beide nicht angetreten",
      description: "Ergebnis −:− – beide erhalten 0 Punkte.",
    },
    {
      code: "0-0.5",
      label: "Weiß verliert, Schwarz bekommt ½",
      description: "Ergebnis 0:½ – Weiß 0 Punkte, Schwarz ½ Punkt.",
    },
    {
      code: "0.5-0",
      label: "Schwarz verliert, Weiß bekommt ½",
      description: "Ergebnis ½:0 – Weiß ½ Punkt, Schwarz 0 Punkte.",
    },
  ];
  specialResultOptions.splice(0, specialResultOptions.length, ...variantResultOptions);
  Object.keys(specialResultDescriptions).forEach((key) => delete specialResultDescriptions[key]);
  variantResultOptions.forEach((option) => {
    specialResultDescriptions[option.code] = option.description;
  });
  window.specialOptionsMarkup = function specialOptionsMarkup(selectedResult) {
    return variantResultOptions
      .map((option) => {
        const active = (selectedResult ?? "") === option.code ? " active" : "";
        const description = esc(option.description);
        return `
          <div class="pv-special-item" role="none">
            <button class="special-option pv-special-option${active}" data-result="${option.code}" type="button" role="menuitem">
              <span class="special-option-code">${esc(resultLabel(option.code))}</span>
              <span class="pv-special-text">
                <span class="special-option-label">${esc(option.label)}</span>
              </span>
            </button>
            <span class="pv-special-info" role="img" tabindex="0" aria-label="Erklärung: ${description}" data-tooltip="${description}">${icons.info}</span>
          </div>
        `;
      })
      .join("");
  };

  // ---------- Chess-Results: title also before Black's name ----------
  window.crTableHead = function crTableHeadVariant(includeResult = true) {
    return `
      <tr>
        <th style="width: 52px">Brett</th>
        <th class="num">Startnr.</th>
        <th>Titel</th>
        <th>Weiß</th>
        <th class="num">Elo</th>
        <th class="num">Pkt.</th>
        ${includeResult ? `<th class="center">Ergebnis</th>` : ""}
        <th class="num">Pkt.</th>
        <th>Titel</th>
        <th>Schwarz</th>
        <th class="num">Elo</th>
        <th class="num">Startnr.</th>
      </tr>
    `;
  };

  window.crPairingRow = function crPairingRowVariant(
    group,
    pairing,
    pointsMap,
    { resultCell = "", rowClass = "", rowData = "", includeResult = true } = {},
  ) {
    const startNumbers = getStartNumberMap(group);
    const whitePoints = pointsMap.get(pairing.white.name) ?? 0;
    const blackPoints = pointsMap.get(pairing.black.name) ?? 0;
    return `
      <tr class="${rowClass}" data-board="${pairing.board}" ${rowData}>
        <td class="cr-board">${pairing.board}</td>
        <td class="num">${startNumbers.get(pairing.white.name) ?? ""}</td>
        <td class="cr-title">${escapeHtml(pairing.white.title || "")}</td>
        <td>${crPlayerButton(group, pairing.white)}</td>
        <td class="num">${escapeHtml(pairing.white.elo)}</td>
        <td class="num">${formatPoints(whitePoints)}</td>
        ${includeResult ? `<td class="cr-result">${resultCell}</td>` : ""}
        <td class="num">${formatPoints(blackPoints)}</td>
        <td class="cr-title">${escapeHtml(pairing.black.title || "")}</td>
        <td>${crPlayerButton(group, pairing.black)}</td>
        <td class="num">${escapeHtml(pairing.black.elo)}</td>
        <td class="num">${startNumbers.get(pairing.black.name) ?? ""}</td>
      </tr>
    `;
  };

  // ---------- Fixed ½-point byes (from swissly) in B/C ----------
  window.computeStandings = function computeStandingsVariant(group, upToRound) {
    const states = new Map(
      group.players.map((player) => [
        player.name,
        { player, points: 0, opponents: [] },
      ]),
    );
    for (let round = 1; round <= upToRound; round += 1) {
      const roundObj = group.roundInfo[round - 1];
      if (!roundObj || roundObj.status === "open") continue;
      if (roundObj.bye) {
        const byeState = states.get(roundObj.bye.name);
        if (byeState) byeState.points += 0.5;
      }
      for (const requested of roundObj.requestedByes ?? []) {
        const requestedState = states.get(requested.name);
        if (requestedState) requestedState.points += 0.5;
      }
      for (const pairing of roundObj.pairings) {
        if (!pairing.result) continue;
        const [whitePoints, blackPoints] = resultPoints(pairing.result);
        const whiteState = states.get(pairing.white.name);
        const blackState = states.get(pairing.black.name);
        if (!whiteState || !blackState) continue;
        whiteState.points += whitePoints;
        blackState.points += blackPoints;
        whiteState.opponents.push(pairing.black.name);
        blackState.opponents.push(pairing.white.name);
      }
    }
    const pointsByName = new Map(
      [...states.entries()].map(([name, state]) => [name, state.points]),
    );
    const startNumbers = getStartNumberMap(group);
    const rows = [...states.values()].map((state) => ({
      ...state,
      buchholz: state.opponents.reduce(
        (sum, opponentName) => sum + (pointsByName.get(opponentName) ?? 0),
        0,
      ),
    }));
    rows.sort(
      (a, b) =>
        b.points - a.points ||
        b.buchholz - a.buchholz ||
        (startNumbers.get(a.player.name) ?? 0) - (startNumbers.get(b.player.name) ?? 0),
    );
    return rows;
  };

  window.createRoundPairingsForGroup = function createRoundPairingsForGroupVariant(
    group,
    roundNumber,
  ) {
    const startNumbers = getStartNumberMap(group);
    const adjustments = group.adjustments ?? { byes: [], withdrawn: [] };
    const requestedByes = adjustments.byes
      .filter((entry) => entry.round === roundNumber)
      .map((entry) => ({ ...entry, type: "bye", points: 0.5 }));
    const withdrawnNames = new Set(
      adjustments.withdrawn
        .filter((entry) => (entry.fromRound ?? 1) <= roundNumber)
        .map((entry) => entry.name),
    );
    const requestedNames = new Set(requestedByes.map((entry) => entry.name));
    let activePlayers =
      roundNumber === 1
        ? [...group.players]
        : computeStandings(group, roundNumber - 1).map((row) => row.player);
    activePlayers = activePlayers.filter(
      (player) =>
        (player.entryRound ?? 1) <= roundNumber &&
        !withdrawnNames.has(player.name) &&
        !requestedNames.has(player.name),
    );
    let byePlayer = null;
    if (activePlayers.length % 2 === 1) {
      const previousByes = new Set(
        group.roundInfo
          .slice(0, roundNumber - 1)
          .map((roundObj) => roundObj.bye?.name)
          .filter(Boolean),
      );
      let byeIndex = -1;
      for (let i = activePlayers.length - 1; i >= 0; i -= 1) {
        if (!previousByes.has(activePlayers[i].name)) {
          byeIndex = i;
          break;
        }
      }
      if (byeIndex < 0) byeIndex = activePlayers.length - 1;
      [byePlayer] = activePlayers.splice(byeIndex, 1);
    }
    if (roundNumber === 1) {
      const half = activePlayers.length / 2;
      const boardOneTopIsWhite = resolveBoardOneTopIsWhite(group);
      return {
        bye: byePlayer,
        requestedByes,
        pairings: activePlayers.slice(0, half).map((topPlayer, index) => {
          const bottomPlayer = activePlayers[index + half];
          const topIsWhite =
            index % 2 === 0 ? boardOneTopIsWhite : !boardOneTopIsWhite;
          return {
            board: index + 1,
            white: topIsWhite ? topPlayer : bottomPlayer,
            black: topIsWhite ? bottomPlayer : topPlayer,
            result: null,
          };
        }),
      };
    }
    const states = new Map(
      activePlayers.map((player) => [
        player.name,
        { player, points: 0, opponents: new Set() },
      ]),
    );
    for (let round = 1; round < roundNumber; round += 1) {
      const previous = group.roundInfo[round - 1];
      if (!previous) continue;
      if (previous.bye && states.has(previous.bye.name)) {
        states.get(previous.bye.name).points += 0.5;
      }
      for (const requested of previous.requestedByes ?? []) {
        if (states.has(requested.name)) {
          states.get(requested.name).points += 0.5;
        }
      }
      for (const pairing of previous.pairings) {
        if (!pairing.result) continue;
        const [whitePoints, blackPoints] = resultPoints(pairing.result);
        const whiteState = states.get(pairing.white.name);
        const blackState = states.get(pairing.black.name);
        if (!whiteState || !blackState) continue;
        whiteState.points += whitePoints;
        blackState.points += blackPoints;
        whiteState.opponents.add(pairing.black.name);
        blackState.opponents.add(pairing.white.name);
      }
    }
    const ordered = [...states.values()].sort(
      (a, b) =>
        b.points - a.points ||
        (startNumbers.get(a.player.name) ?? 0) - (startNumbers.get(b.player.name) ?? 0),
    );
    const pairs = pairPlayersInScoreOrder(ordered, states);
    return {
      bye: byePlayer,
      requestedByes,
      pairings: pairs.map(([firstPlayer, secondPlayer], index) => {
        const firstIsWhite = index % 2 === 0;
        return {
          board: index + 1,
          white: firstIsWhite ? firstPlayer : secondPlayer,
          black: firstIsWhite ? secondPlayer : firstPlayer,
          result: null,
        };
      }),
    };
  };

  window.playerRoundEntries = function playerRoundEntriesVariant(group, player) {
    return Array.from({ length: group.rounds }, (_, index) => {
      const round = index + 1;
      const roundObj = group.roundInfo[index];
      if (!roundObj || roundObj.status === "open") {
        return { round, state: "open" };
      }
      if (roundObj.bye && roundObj.bye.name === player.name) {
        return { round, state: "bye", points: 0.5 };
      }
      const pairing = roundObj.pairings.find(
        (entry) =>
          entry.white.name === player.name || entry.black.name === player.name,
      );
      if (!pairing) return { round, state: "none", points: 0 };
      const isWhite = pairing.white.name === player.name;
      const opponent = isWhite ? pairing.black : pairing.white;
      const [whitePoints, blackPoints] = resultPoints(pairing.result);
      const points = pairing.result ? (isWhite ? whitePoints : blackPoints) : null;
      const outcome =
        points === null
          ? "open"
          : points === 1
            ? "win"
            : points === 0.5
              ? "draw"
              : "loss";
      return {
        round,
        state: "played",
        pairing,
        opponent,
        color: isWhite ? "white" : "black",
        points,
        outcome,
        board: pairing.board,
        result: pairing.result,
      };
    });
  };

  function setByeNote(element, roundObj) {
    if (!element) return;
    const parts = [];
    if (roundObj.bye) parts.push(`Spielfrei: ${roundObj.bye.name} · ½ Punkt`);
    for (const entry of roundObj.requestedByes ?? []) {
      if (entry.type === "bye") parts.push(`Bye: ${entry.name} · ½ Punkt`);
    }
    element.hidden = parts.length === 0;
    element.textContent = parts.join(" · ");
  }

  function fixPlayerDialogByes() {
    $$("#player-dialog .player-timeline-item").forEach((item) => {
      if (!item.querySelector("strong")?.textContent.includes("Spielfrei")) return;
      const sub = item.querySelector("p");
      if (sub) sub.textContent = "Kein Gegner · ½ Punkt";
      const res = item.querySelector(".player-timeline-res");
      if (res) res.textContent = "½ Pkt.";
    });
    $$("#player-dialog .player-cr-opp").forEach((cell) => {
      if (cell.textContent.trim() === "Spielfrei") {
        const row = cell.closest("tr");
        if (row) {
          const numCell = row.querySelector(".player-cr-num");
          if (numCell && numCell.textContent.trim() === "1") numCell.textContent = "½";
        }
      }
    });
  }

  // Offline/sync UI is removed in B/C; the base publish-state renderer expects it.
  window.renderPublishState = function renderPublishStateVariant() {};

  // Force the single demo group and the inline result entry.
  const originalRenderScreen = window.renderScreen;
  const originalRenderCockpitGroups = window.renderCockpitGroups;
  const originalRenderRoundEntryScreen = window.renderRoundEntryScreen;
  const originalRenderRoundReviewScreen = window.renderRoundReviewScreen;
  const originalRenderCockpitStandings = window.renderCockpitStandings;

  function resetToSwisslyOverview() {
    const fresh = createTournamentState(tournamentConfigs.winter);
    groups = fresh.groups;
    groupOrder = fresh.groupOrder;
    activeTournamentId = "winter";
    currentGroupId = "open";
    cockpitTab = "overview";
    currentScreen = "overview";
    const group = getOpenGroup();
    group.checked = true;
    group.rankingCreated = true;
    group.configurationConfirmed = true;
    group.inPlay = false;
    group.pendingTransfer = false;
    group.groupCompleted = false;
    group.activeRound = null;
    group.activeRoundView = null;
    group.adjustments = { byes: [], withdrawn: [] };
    group.roundOneColorPreference = "random";
    group.roundInfo = Array.from({ length: group.rounds }, (_, index) =>
      createRoundInfo(index + 1),
    );
    protoState.entryMode = "inline";
    protoState.pairingView =
      new URLSearchParams(window.location.search).get("pairview") === "list"
        ? "list"
        : "chessresults";
    variantState.bSidebarPanel = "actions";
    variantState.bSidebarMode = "collapsible";
    variantState.bSidebarCollapsed = true;
    variantState.correction = null;
    variantState.actionPopover = null;
    variantState.prompt = null;
    variantState.skipReview = isC;
    variantState.cCardStandingsExpanded = false;
    window.clearTimeout(variantState.entryTimer);
    closePopover();
    closeCActionMenu();
    closeAllPrintMenus();
    document.body.classList.remove(
      "pv-has-sidebar",
      "pv-sidebar-collapsed",
      "pv-sidebar-mode-fixed",
      "pv-sidebar-mode-collapsible",
      "pv-drawer-open",
      "pv-success-mode",
    );
    const backdrop = $("#pv-sidebar-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  function getOpenGroup() {
    return groups.open ?? groups[groupOrder[0]];
  }

  function getActionEligibleRounds(group) {
    return group.roundInfo
      .filter(
        (roundObj) =>
          roundObj.status === "open" ||
          (roundObj.status === "active" && !roundObj.pairingsPublished),
      )
      .map((roundObj) => roundObj.number);
  }

  function roundStatusLabel(roundObj) {
    if (roundObj.status === "completed") return "Abgeschlossen";
    if (roundObj.status === "active") {
      return roundObj.pairingsPublished ? "Ergebniseingabe" : "Paarungen offen";
    }
    return "Offen";
  }

  function defaultActionRound(group, type) {
    const eligible = getActionEligibleRounds(group);
    if (!eligible.length) return null;
    if (type === "add-player" || type === "late-entry") {
      return eligible.includes(1) ? 1 : eligible[0];
    }
    return eligible.includes(group.activeRound) ? group.activeRound : eligible[0];
  }

  function getNextUnpublishedRound(group) {
    return defaultActionRound(group, "bye");
  }

  function isRoundOneNotRunning(group) {
    const roundOne = group.roundInfo[0];
    return (
      Boolean(roundOne) &&
      (roundOne.status === "open" ||
        (roundOne.status === "active" && !roundOne.pairingsPublished))
    );
  }

  function getBoardOneColorPreference(group) {
    const value = group.roundOneColorPreference;
    return ["random", "top-white", "top-black"].includes(value) ? value : "random";
  }

  function resolveBoardOneTopIsWhite(group) {
    const preference = getBoardOneColorPreference(group);
    if (preference === "top-white") return true;
    if (preference === "top-black") return false;
    return Math.random() < 0.5;
  }

  function getBoardOneTopPlayer(group, pairing) {
    if (!pairing) return null;
    const startNumbers = getStartNumberMap(group);
    const whiteNumber = startNumbers.get(pairing.white.name) ?? 0;
    const blackNumber = startNumbers.get(pairing.black.name) ?? 0;
    return whiteNumber <= blackNumber ? pairing.white : pairing.black;
  }

  function boardOneColorSummary(group) {
    const roundOne = group.roundInfo[0];
    const pairing =
      roundOne && roundOne.status !== "open" ? roundOne.pairings?.[0] : null;
    if (!pairing) {
      return getBoardOneColorPreference(group) === "random"
        ? "Standard: zufällig"
        : `Vorauswahl: ${getBoardOneColorPreference(group) === "top-white" ? "Weiß" : "Schwarz"}`;
    }
    const top = getBoardOneTopPlayer(group, pairing);
    const topIsWhite = pairing.white.name === top.name;
    return `${top.name} erhält ${topIsWhite ? "Weiß" : "Schwarz"}`;
  }

  function applyBoardOneColorPreference(group, preference) {
    group.roundOneColorPreference = preference;
    const roundOne = group.roundInfo[0];
    const pairing =
      roundOne && roundOne.status !== "open" ? roundOne.pairings?.[0] : null;
    if (!pairing) return;
    const top = getBoardOneTopPlayer(group, pairing);
    const topIsWhite = resolveBoardOneTopIsWhite(group);
    const currentlyTopIsWhite = pairing.white.name === top.name;
    if (currentlyTopIsWhite !== topIsWhite) {
      const previousWhite = pairing.white;
      pairing.white = pairing.black;
      pairing.black = previousWhite;
    }
  }

  function eligiblePlayersForAction(group, type, roundNumber) {
    const withdrawn = new Set(
      (group.adjustments.withdrawn ?? [])
        .filter((entry) => (entry.fromRound ?? 1) <= roundNumber)
        .map((entry) => entry.name),
    );
    return group.players.filter(
      (player) => !withdrawn.has(player.name) && (player.entryRound ?? 1) <= roundNumber,
    );
  }

  function hasAnyCorrectionCandidate(group) {
    return group.roundInfo.some(
      (roundObj) =>
        roundObj.status === "completed" ||
        (roundObj.status === "active" && roundObj.pairingsPublished),
    );
  }

  function formatTournamentDate() {
    return "Sa, 16.01.2027";
  }

  function infoSection(title, rows) {
    return `
      <section class="pv-info-section">
        <div class="pv-info-head">${esc(title)}</div>
        <dl class="pv-info-list">
          ${rows
            .map(
              ([label, value]) => `
                <div class="pv-info-row">
                  <dt>${esc(label)}</dt>
                  <dd>${esc(value)}</dd>
                </div>
              `,
            )
            .join("")}
        </dl>
      </section>
    `;
  }

  function readOnlyInfoSections() {
    return [
      infoSection("Spielbetrieb", [
        ["Bedenkzeit", "90 Min. + 30 Sek./Zug"],
        ["Karenzzeit", "15 Minuten"],
        ["Punkte", "Sieg 1 · Remis ½ · Niederlage 0"],
        ["Standard-Bye", "½ Punkt (aus swissly)"],
        ["Wunsch-Bye", "½ Punkt (aus swissly)"],
        ["Ratingliste", "FIDE-Liste 01.01.2027"],
      ]),
      infoSection("Feinwertung", [
        ["1", "Buchholz"],
        ["2", "Buchholz Cut-1"],
        ["3", "Sonneborn-Berger"],
        ["4", "Direkter Vergleich"],
        ["5", "Losentscheid"],
      ]),
      infoSection("Veröffentlichung", [
        ["Ergebnisse direkt veröffentlichen", "Ja"],
        ["Rangliste", "Immer live"],
      ]),
      infoSection("Zeitplan · Open", [
        ["Runde 1", `${formatTournamentDate()} · 10:00`],
        ["Runde 2", `${formatTournamentDate()} · 14:00`],
      ]),
      infoSection("Ort & Kontakt", [
        ["Spielsaal", "Turnhalle Thun, Halle 2"],
        ["Turnierleitung", "Jonas Müller"],
        ["Schiedsrichter", "Claudia Keller"],
        ["Kontakt", "turnier@winteropen-thun.ch"],
      ]),
    ].join("");
  }

  // ---------- Standings: rating number (Elo), points and Buchholz ----------
  function roundHasRecordedResults(roundObj) {
    if (!roundObj) return false;
    if (roundObj.bye) return true;
    if ((roundObj.requestedByes ?? []).length) return true;
    return (roundObj.pairings ?? []).some((pairing) => Boolean(pairing.result));
  }

  // Number of the round the shown standings actually reflect. An active round
  // only counts once at least one result (or bye) has been recorded.
  function getStandingsUpToRound(group) {
    if (!group) return 0;
    const completed = group.roundInfo.filter(
      (roundObj) => roundObj.status === "completed",
    ).length;
    const activeNumber = group.activeRound ?? 0;
    const activeRound = activeNumber ? group.roundInfo[activeNumber - 1] : null;
    if (
      activeRound &&
      activeRound.status !== "completed" &&
      roundHasRecordedResults(activeRound)
    ) {
      return Math.max(completed + 1, activeNumber);
    }
    return completed;
  }

  function standingsTableRowsMarkup(group, upToRound, options = {}) {
    const maxEntryRound = Math.max(1, upToRound);
    const rows = computeStandings(group, upToRound).filter(
      (row) => (row.player.entryRound ?? 1) <= maxEntryRound,
    );
    if (!rows.length) {
      return {
        count: 0,
        html: `
          <tr>
            <td class="ranking-empty" colspan="6">${options.emptyText ?? "Keine Teilnehmer in dieser Gruppe."}</td>
          </tr>
        `,
      };
    }
    const startNumbers = getStartNumberMap(group);
    return {
      count: rows.length,
      html: rows
        .map((row, index) => {
          const isExtra =
            options.collapseAfter != null && index >= options.collapseAfter;
          const isHiddenExtra = isExtra && !variantState.cCardStandingsExpanded;
          return `
            <tr${isExtra ? ' data-pv-more-row' : ""}${isHiddenExtra ? " hidden" : ""}>
              <td class="num-cell">${index + 1}</td>
              <td class="num-cell standing-startno">${startNumbers.get(row.player.name) ?? "–"}</td>
              <td class="standing-name-cell">
                <button
                  type="button"
                  class="standing-name player-link"
                  data-player-name="${escapeHtml(row.player.name)}"
                  data-player-group="${groupIdOf(group)}"
                  title="Spieleransicht öffnen"
                >${escapeHtml(row.player.name)}</button>
              </td>
              <td class="num-cell" title="Wertungszahl (Elo)">${escapeHtml(row.player.elo ?? "–")}</td>
              <td class="num-cell standing-points">${formatPoints(row.points)}</td>
              <td class="num-cell">${formatPoints(row.buchholz)}</td>
            </tr>
          `;
        })
        .join(""),
    };
  }

  window.renderStandingsRows = function renderStandingsRowsVariant(
    tbodyId,
    group,
    requestedRound,
  ) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    const upToRound =
      tbodyId === "review-standings-rows"
        ? (requestedRound ?? getStandingsUpToRound(group))
        : getStandingsUpToRound(group);
    tbody.innerHTML = standingsTableRowsMarkup(group, upToRound).html;
  };

  function setupStandingsColumns() {
    $$("#cockpit-standings .standings-group-card thead tr, #round-review-screen .standings-panel thead tr").forEach(
      (row) => {
        const rankHeader = row.children[0];
        const nameHeader = row.children[1];
        if (!rankHeader || !nameHeader) return;
        if (!row.querySelector("[data-pv-start-col]")) {
          const startTh = document.createElement("th");
          startTh.className = "num-cell";
          startTh.dataset.pvStartCol = "";
          startTh.title = "Startnummer";
          startTh.textContent = "Startnr.";
          rankHeader.insertAdjacentElement("afterend", startTh);
        }
        if (!row.querySelector("[data-pv-rating-col]")) {
          const ratingTh = document.createElement("th");
          ratingTh.className = "num-cell";
          ratingTh.dataset.pvRatingCol = "";
          ratingTh.title = "Wertungszahl (Elo)";
          ratingTh.textContent = "Elo";
          nameHeader.insertAdjacentElement("afterend", ratingTh);
        }
      },
    );
  }

  // ---------- Live standings context (round actually reflected + Buchholz) ----------
  window.renderCockpitStandings = function renderCockpitStandingsVariant() {
    originalRenderCockpitStandings();
    groupOrder.forEach((groupId) => {
      const group = groups[groupId];
      const meta = document.getElementById(`standings-${groupId}-meta`);
      if (!meta) return;
      const upToRound = getStandingsUpToRound(group);
      const stand =
        upToRound > 0 ? `Stand nach Runde ${upToRound}` : "Stand vor Runde 1";
      meta.textContent = `${group.players.length} Teilnehmer · ${stand} · Wertung: Buchholz`;
    });
    const standingsPrintOptions = getPrintOptions(getOpenGroup()).filter(
      (item) => item.kind === "start" || item.kind === "standings",
    );
    updatePrintDropdown($("#pv-print-standings"), getOpenGroup(), standingsPrintOptions);
  };

  // ---------- Printouts (hidden behind expandable controls / B sidebar section) ----------
  function getPrintOptions(group) {
    const roundOptions = group.roundInfo.flatMap((roundObj, index) => {
      const roundNumber = index + 1;
      const pairingsReady =
        roundObj.status !== "open" && roundObj.pairings.length > 0;
      const resultsReady =
        roundObj.status === "completed" ||
        (roundObj.status === "active" && roundObj.pairingsPublished);
      const standingsReady = resultsReady;
      return [
        {
          kind: "pairings",
          round: roundNumber,
          label: `Paarungen Runde ${roundNumber}`,
          available: pairingsReady,
          meta: pairingsReady
            ? `${roundObj.pairings.length} Paarungen`
            : "Noch nicht erstellt",
        },
        {
          kind: "results",
          round: roundNumber,
          label: `Ergebnisse Runde ${roundNumber}`,
          available: resultsReady,
          meta: resultsReady ? "Veröffentlicht" : "Noch nicht verfügbar",
        },
        {
          kind: "standings",
          round: roundNumber,
          label: `Rangliste nach Runde ${roundNumber}`,
          available: standingsReady,
          meta: standingsReady ? "Wertung: Buchholz" : "Noch nicht verfügbar",
        },
      ];
    });
    return [
      {
        kind: "start",
        label: "Startrangliste",
        available: true,
        meta: "Alle Teilnehmer",
      },
      ...roundOptions,
    ];
  }

  function printOptionsMarkup(group, itemClass = "pv-print-item", options = null) {
    return (options ?? getPrintOptions(group))
      .map(
        (item) => `
          <button
            class="${itemClass}"
            type="button"
            role="menuitem"
            data-pv-print="${item.kind}"
            ${item.round ? `data-pv-round="${item.round}"` : ""}
            ${item.available ? "" : "disabled"}
          >
            <span class="pv-print-item-label">${esc(item.label)}</span>
            <span class="pv-print-item-meta">${esc(item.meta)}</span>
          </button>
        `,
      )
      .join("");
  }

  function handlePrintItem(kind, roundNumber) {
    const group = getOpenGroup();
    let message = "Startrangliste wird gedruckt … (Prototyp)";
    if (kind === "pairings") {
      message = `Paarungen Runde ${roundNumber} werden gedruckt … (Prototyp)`;
    } else if (kind === "results") {
      message = `Ergebnisse Runde ${roundNumber} werden gedruckt … (Prototyp)`;
    } else if (kind === "standings") {
      message = `Rangliste nach Runde ${roundNumber} wird gedruckt … (Prototyp)`;
    }
    showToast(`${group.name}: ${message}`);
  }

  function ensurePrintDropdown(anchorId, dropdownId) {
    const anchor = document.getElementById(anchorId);
    if (!anchor) return document.getElementById(dropdownId);
    const existing = document.getElementById(dropdownId);
    if (existing) {
      anchor.hidden = true;
      return existing;
    }
    const wrap = document.createElement("div");
    wrap.className = "pv-print-dropdown";
    wrap.id = dropdownId;
    wrap.innerHTML = `
      <button class="btn btn-outline pv-print-trigger" type="button" aria-expanded="false" aria-haspopup="menu">
        ${icons.printer}
        <span>Ausdrucke</span>
        ${icons.chevron}
      </button>
      <div class="pv-print-menu" role="menu" hidden></div>
    `;
    anchor.parentNode.insertBefore(wrap, anchor);
    anchor.hidden = true;
    return wrap;
  }

  function refreshPrintDropdown(anchorId, dropdownId, group) {
    const wrap = ensurePrintDropdown(anchorId, dropdownId);
    updatePrintDropdown(wrap, group);
    return wrap;
  }

  function updatePrintDropdown(root, group, options = null) {
    if (!root) return;
    const menu = root.querySelector(".pv-print-menu");
    if (menu) menu.innerHTML = printOptionsMarkup(group, "pv-print-item", options);
  }

  function closeAllPrintMenus() {
    $$(".pv-print-menu").forEach((menu) => {
      menu.hidden = true;
    });
    $$(".pv-print-trigger").forEach((trigger) => {
      trigger.setAttribute("aria-expanded", "false");
    });
  }

  // ---------- Prototype flow mode (skip results review) ----------
  function flowModeButtonsMarkup() {
    return `
      <div class="pv-proto-flow">
        <span class="pv-proto-flow-label">Ergebnisse</span>
        <div class="segmented pv-flow-switch" role="group" aria-label="Ergebnisse prüfen">
          <button type="button" data-pv-flow-mode="review">Mit Prüfung</button>
          <button type="button" data-pv-flow-mode="direct" title="Ergebnisse werden nach vollständiger Eingabe ohne Prüfschritt per Klick veröffentlicht.">Ohne Prüfung</button>
        </div>
      </div>
    `;
  }

  function syncFlowModeButtons() {
    $$("[data-pv-flow-mode]").forEach((button) => {
      const active =
        (button.dataset.pvFlowMode === "direct") === variantState.skipReview;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setFlowMode(mode) {
    const direct = mode === "direct";
    if (variantState.skipReview === direct) return;
    variantState.skipReview = direct;
    closePopover();
    renderScreen();
    showToast(
      direct
        ? "Prototyp: Prüfschritt aus – du veröffentlichst Ergebnisse nach vollständiger Eingabe per Klick."
        : "Prototyp: Ergebnisse werden vor dem Veröffentlichen geprüft.",
    );
  }

  function setupFlowToggle() {
    [
      "cockpit-screen",
      "overview-screen",
      "round-entry-screen",
      "round-review-screen",
    ].forEach((screenId) => {
      const actions = document.querySelector(
        `#${screenId} .management-header .header-actions`,
      );
      if (!actions || actions.querySelector(".pv-proto-flow")) return;
      actions.insertAdjacentHTML("afterbegin", flowModeButtonsMarkup());
    });
  }

  // ---------- Direct brand case switch at the Play word ----------
  function brandCaseWord(value) {
    if (value === "lower") return "play";
    if (value === "title") return "Play";
    return "PLAY";
  }

  function setupBrandCaseSwitch() {
    const triggers = [$("#header-brand-play"), $("#footer-brand-play")].filter(Boolean);
    if (!triggers.length) return;
    triggers.forEach((trigger) => {
      trigger.classList.add("pv-brand-trigger");
      trigger.setAttribute("role", "button");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("aria-haspopup", "menu");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("title", "Schreibweise von Play wechseln");
    });
    const menu = document.createElement("div");
    menu.className = "pv-brand-switch-menu";
    menu.id = "pv-brand-switch-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "Schreibweise von Play");
    menu.hidden = true;
    menu.innerHTML = ["upper", "title", "lower"]
      .map(
        (value) => `
          <button type="button" role="menuitemradio" data-pv-brand-case="${value}" aria-checked="false">
            <span>${brandCaseWord(value)}</span>
            ${icons.check}
          </button>
        `,
      )
      .join("");
    document.body.appendChild(menu);
    let activeTrigger = null;

    function syncMenu() {
      const current = protoState.brandCase ?? "upper";
      $$("[data-pv-brand-case]", menu).forEach((button) => {
        const active = button.dataset.pvBrandCase === current;
        button.classList.toggle("active", active);
        button.setAttribute("aria-checked", active ? "true" : "false");
      });
    }

    function closeMenu() {
      menu.hidden = true;
      if (activeTrigger) activeTrigger.setAttribute("aria-expanded", "false");
      activeTrigger = null;
    }

    function openMenu(trigger) {
      syncMenu();
      menu.hidden = false;
      activeTrigger = trigger;
      trigger.setAttribute("aria-expanded", "true");
      const rect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const left = Math.min(
        Math.max(8, rect.left),
        Math.max(8, window.innerWidth - menuRect.width - 8),
      );
      let top = rect.bottom + 6;
      if (top + menuRect.height > window.innerHeight - 8) {
        top = Math.max(8, rect.top - menuRect.height - 6);
      }
      menu.style.left = `${left}px`;
      menu.style.top = `${top}px`;
    }

    function toggleMenu(trigger) {
      if (activeTrigger === trigger && !menu.hidden) closeMenu();
      else openMenu(trigger);
    }

    window.closeBrandSwitchMenu = closeMenu;
    triggers.forEach((trigger) => {
      trigger.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          toggleMenu(trigger);
        } else if (event.key === "ArrowDown") {
          event.preventDefault();
          openMenu(trigger);
          menu.querySelector("button")?.focus();
        }
      });
    });
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".pv-brand-trigger");
      if (trigger) {
        event.preventDefault();
        event.stopPropagation();
        toggleMenu(trigger);
        return;
      }
      const option = event.target.closest("[data-pv-brand-case]");
      if (option) {
        event.preventDefault();
        event.stopPropagation();
        protoState.brandCase = option.dataset.pvBrandCase;
        renderBrand();
        closeMenu();
        showToast(`Marke: swissly ${brandCaseWord(protoState.brandCase)}`);
        return;
      }
      if (!menu.hidden && !event.target.closest("#pv-brand-switch-menu")) {
        closeMenu();
      }
    });
    window.addEventListener("resize", closeMenu);
    window.addEventListener("scroll", closeMenu, true);
  }

  function setupPlayerDialogMerged() {
    const switcher = $("#player-view-switch");
    if (switcher) {
      const timelineButton = switcher.querySelector('[data-player-view="timeline"]');
      if (timelineButton) timelineButton.remove();
    }
    if (protoState.playerView === "timeline") protoState.playerView = "card";
    window.renderPlayerDialog = function renderPlayerDialogMerged() {
      if (!playerDialogName || !playerDialogGroupId) return;
      const group = groups[playerDialogGroupId];
      const player = group?.players.find((entry) => entry.name === playerDialogName);
      if (!player) return;
      const summary = getPlayerSummary(group, player);
      const startNumbers = getStartNumberMap(group);
      document.getElementById("player-dialog-title").textContent = player.name;
      document.getElementById("player-dialog-meta").textContent =
        `${group.name} · ${player.title ? `${player.title} · ` : ""}Startnr. ${startNumbers.get(player.name) ?? "–"} · Elo ${player.elo} · ${player.club}`;
      const view = protoState.playerView === "chessresults" ? "chessresults" : "card";
      syncSegmentedGroup("#player-view-switch", "playerView", view);
      const body = document.getElementById("player-dialog-body");
      if (view === "card") {
        body.innerHTML = `
          ${renderPlayerCardView(group, player, summary)}
          <section class="pv-player-history" aria-labelledby="pv-player-history-title">
            <h3 id="pv-player-history-title">Verlauf</h3>
            ${renderPlayerTimelineView(group, player, summary)}
          </section>
        `;
      } else {
        body.innerHTML = renderPlayerChessResults(group, player, summary);
      }
    };
  }

  function setupStaticInfo() {
    if (!isC) return;
    const settings = $("#cockpit-settings");
    if (!settings) return;
    settings.innerHTML = `
      <div class="section-head" style="margin-bottom: 12px">
        <div class="section-title">
          <h2 id="cockpit-settings-title"><span class="settings-label">Ablauf</span></h2>
          <span class="section-count">Turnierinfos · aus swissly übernommen</span>
        </div>
      </div>
      <div class="settings-grid">
        <section class="settings-card" aria-labelledby="settings-run-title">
          <div class="settings-card-head">
            <h2 id="settings-run-title">Spielbetrieb</h2>
            <p>Regeln und Zeiten für die Runden.</p>
          </div>
          <dl class="settings-list">
            <div class="settings-row"><dt>Bedenkzeit</dt><dd>90 Min. + 30 Sek./Zug</dd></div>
            <div class="settings-row"><dt>Karenzzeit</dt><dd>15 Minuten</dd></div>
            <div class="settings-row"><dt>Punkte</dt><dd>Sieg 1 · Remis ½ · Niederlage 0</dd></div>
            <div class="settings-row"><dt>Standard-Bye</dt><dd>½ Punkt (aus swissly, nicht änderbar)</dd></div>
            <div class="settings-row"><dt>Wunsch-Bye</dt><dd>½ Punkt (aus swissly, nicht änderbar)</dd></div>
            <div class="settings-row"><dt>Ratingliste</dt><dd>FIDE-Liste 01.01.2027</dd></div>
          </dl>
        </section>
        <section class="settings-card" aria-labelledby="settings-tiebreak-title">
          <div class="settings-card-head">
            <h2 id="settings-tiebreak-title">Feinwertung</h2>
            <p>Reihenfolge bei Punktgleichheit.</p>
          </div>
          <ol class="tiebreak-list">
            <li class="tiebreak-item"><span class="tiebreak-number">1</span><span class="tiebreak-name">Buchholz</span></li>
            <li class="tiebreak-item"><span class="tiebreak-number">2</span><span class="tiebreak-name">Buchholz Cut-1</span></li>
            <li class="tiebreak-item"><span class="tiebreak-number">3</span><span class="tiebreak-name">Sonneborn-Berger</span></li>
            <li class="tiebreak-item"><span class="tiebreak-number">4</span><span class="tiebreak-name">Direkter Vergleich</span></li>
            <li class="tiebreak-item"><span class="tiebreak-number">5</span><span class="tiebreak-name">Losentscheid</span></li>
          </ol>
        </section>
        <section class="settings-card" aria-labelledby="settings-publish-title">
          <div class="settings-card-head">
            <h2 id="settings-publish-title">Veröffentlichung</h2>
            <p>Was direkt auf der Turnierseite sichtbar ist.</p>
          </div>
          <dl class="settings-list">
            <div class="settings-row"><dt>Ergebnisse direkt veröffentlichen</dt><dd>Ja</dd></div>
            <div class="settings-row"><dt>Rangliste</dt><dd>Immer live</dd></div>
          </dl>
          <p class="settings-inline-note">
            Die Rangliste wird immer live angezeigt. Paarungen veröffentlichst du nach
            der Auslosung direkt in der Rundenansicht.
          </p>
        </section>
        <section class="settings-card settings-schedule-card" aria-labelledby="settings-schedule-title">
          <div class="settings-card-head">
            <h2 id="settings-schedule-title">Zeitplan pro Gruppe</h2>
            <p>Zeitplan der Gruppe aus swissly.</p>
          </div>
          <div class="schedule-groups">
            <section class="schedule-group">
              <div class="schedule-group-head">
                <span class="schedule-group-name">Open</span>
                <span class="schedule-group-meta">16 Teilnehmer · 2 Runden</span>
              </div>
              <ul class="schedule-rounds">
                <li class="schedule-round">
                  <span class="schedule-round-label">Runde 1</span>
                  <span class="schedule-round-date">${formatTournamentDate()}</span>
                  <span class="schedule-round-time">10:00</span>
                </li>
                <li class="schedule-round">
                  <span class="schedule-round-label">Runde 2</span>
                  <span class="schedule-round-date">${formatTournamentDate()}</span>
                  <span class="schedule-round-time">14:00</span>
                </li>
              </ul>
            </section>
          </div>
        </section>
        <section class="settings-card settings-contact-card" aria-labelledby="settings-contact-title">
          <div class="settings-card-head">
            <h2 id="settings-contact-title">Ort &amp; Kontakt</h2>
            <p>Für Rückfragen während des Turniers.</p>
          </div>
          <dl class="settings-list">
            <div class="settings-row"><dt>Spielsaal</dt><dd>Turnhalle Thun, Halle 2</dd></div>
            <div class="settings-row"><dt>Turnierleitung</dt><dd>Jonas Müller</dd></div>
            <div class="settings-row"><dt>Schiedsrichter</dt><dd>Claudia Keller</dd></div>
            <div class="settings-row"><dt>Kontakt</dt><dd>turnier@winteropen-thun.ch</dd></div>
          </dl>
        </section>
      </div>
    `;
  }

  // ---------- Inject shared variant DOM ----------
  const page = $(".page");
  const sidebarMarkup = isB
    ? `
      <aside class="pv-sidebar" id="pv-sidebar" aria-label="Turnier-Seitenleiste">
        <div class="pv-sidebar-head">
          <div class="pv-sidebar-group">
            <span class="pv-sidebar-kicker">swissly PLAY</span>
            <strong>Open</strong>
            <span class="pv-sidebar-round" id="pv-sidebar-round">Runde 1 · Paarungen</span>
          </div>
          <button class="pv-sidebar-collapse" id="pv-sidebar-collapse" type="button" aria-label="Seitenleiste einklappen" title="Einklappen">
            ${icons.collapse}
          </button>
        </div>
        <nav class="pv-sidebar-nav" aria-label="Turnierbereiche">
          <button class="pv-sidebar-nav-item" type="button" data-pv-panel="standings" title="Rangliste">
            ${icons.list}<span class="pv-nav-label">Rangliste</span>
          </button>
          <button class="pv-sidebar-nav-item" type="button" data-pv-panel="info" title="Turnierinfos">
            ${icons.info}<span class="pv-nav-label">Turnierinfos</span>
          </button>
          <button class="pv-sidebar-nav-item active" type="button" data-pv-panel="actions" title="Aktionen">
            ${icons.actions}<span class="pv-nav-label">Aktionen</span>
          </button>
          <button class="pv-sidebar-nav-item" type="button" data-pv-panel="prints" title="Ausdrucke">
            ${icons.printer}<span class="pv-nav-label">Ausdrucke</span>
          </button>
        </nav>
        <div class="pv-sidebar-body" id="pv-sidebar-body"></div>
        <div class="pv-sidebar-footer">
          <button class="pv-sidebar-expand" id="pv-sidebar-expand" type="button" aria-label="Seitenleiste ausklappen" title="Ausklappen">
            ${icons.expand}
          </button>
          <div class="pv-sidebar-mode">
            <span>Prototyp · Seitenleiste</span>
            <div class="pv-sidebar-mode-switch" role="group" aria-label="Modus der Seitenleiste">
              <button type="button" data-pv-sidebar-mode="fixed" class="active">Dauerhaft</button>
              <button type="button" data-pv-sidebar-mode="collapsible">Einklappbar</button>
            </div>
          </div>
        </div>
      </aside>
      <div class="pv-sidebar-backdrop" id="pv-sidebar-backdrop" hidden></div>
    `
    : "";
  const customMarkup = `
    ${sidebarMarkup}
    <div class="pv-popover-backdrop" id="pv-popover-backdrop" hidden></div>
    <div class="pv-popover pv-popover--modal" id="pv-popover" role="dialog" aria-modal="true" aria-labelledby="pv-popover-title" hidden>
      <div class="pv-popover-head">
        <div>
          <div class="pv-popover-kicker" id="pv-popover-kicker">Aktion</div>
          <h2 id="pv-popover-title">Aktion</h2>
        </div>
        <button class="pv-popover-close" id="pv-popover-close" type="button" aria-label="Schließen">
          ${icons.close}
        </button>
      </div>
      <div class="pv-popover-body" id="pv-popover-body"></div>
      <div class="pv-popover-actions" id="pv-popover-actions"></div>
    </div>
    <div class="screen" id="pv-report-screen" hidden>
      <main class="container main pv-report-main">
        <section class="pv-report-card" aria-labelledby="pv-report-title">
          <div class="dialog-kicker">swissly PLAY</div>
          <h1 id="pv-report-title" style="font-size: 22px; font-weight: 650; letter-spacing: -0.015em">Report</h1>
          <p class="pv-report-intro" style="margin-top: 8px">
            Prüfe den Report für Winteropen Thun 2027 · Open. Der Report wird als
            Vorschau angezeigt und anschließend direkt an swissly gesendet.
          </p>
          <div class="pv-report-preview">
            <div class="pv-report-preview-head">
              <span>report.txt</span>
              <span>Vorschau · leer</span>
            </div>
            <pre class="pv-report-preview-body" id="pv-report-preview-body"></pre>
          </div>
          <div class="pv-report-actions">
            <button class="btn btn-primary" id="pv-report-submit" type="button">
              Report absenden
            </button>
          </div>
        </section>
      </main>
    </div>
    <div class="screen pv-success-screen" id="pv-success-screen" hidden>
      <main class="container pv-success-main">
        <div class="pv-success-card">
          <span class="pv-success-icon">${icons.check}</span>
          <h1>Report abgesendet</h1>
          <p>Der Report für Winteropen Thun 2027 · Open wurde an swissly übermittelt.</p>
          <button class="btn btn-primary" id="pv-success-back" type="button">
            Zurück zu swissly
          </button>
        </div>
      </main>
    </div>
  `;
  const footerEl = $(".site-footer");
  if (footerEl) footerEl.insertAdjacentHTML("beforebegin", customMarkup);
  else page.insertAdjacentHTML("beforeend", customMarkup);

  // Add correction banners to round screens.
  const correctionBannerEntry = document.createElement("div");
  correctionBannerEntry.className = "pv-correction-banner";
  correctionBannerEntry.id = "pv-correction-banner-entry";
  correctionBannerEntry.hidden = true;
  correctionBannerEntry.innerHTML = `<span>${icons.info}</span><span></span>`;
  const entrySection = $("#round-entry-screen main section");
  if (entrySection) entrySection.insertBefore(correctionBannerEntry, entrySection.firstChild);

  const correctionBannerReview = document.createElement("div");
  correctionBannerReview.className = "pv-correction-banner";
  correctionBannerReview.id = "pv-correction-banner-review";
  correctionBannerReview.hidden = true;
  correctionBannerReview.innerHTML = `<span>${icons.info}</span><span></span>`;
  const reviewSection = $("#round-review-screen main section");
  if (reviewSection) reviewSection.insertBefore(correctionBannerReview, reviewSection.firstChild);

  // Update the pairings publish note (no manual regeneration wording).
  const publishNote = $("#pairings-publish-note");
  if (publishNote) {
    publishNote.innerHTML = `
      <span>
        <strong>Paarungen noch nicht veröffentlicht.</strong>
        Prüfe die Auslosung und veröffentliche die Paarungen anschließend, um mit der
        Ergebniseingabe zu starten. Nach der Veröffentlichung dürfen Paarungen nach FIDE
        C.04.2, 4.4 nur in engen Ausnahmefällen geändert werden.
      </span>
    `;
  }

  // Flow progress: no configuration step in B/C; always the classic 4-step bar.
  const flowSteps = [
    "Paarungen Runde 1",
    "Ergebnisse Runde 1",
    "Paarungen Runde 2",
    "Ergebnisse Runde 2",
  ];
  function progressStepFor(progress) {
    const screenId = progress.closest(".screen")?.id;
    if (screenId === "round-entry-screen" || screenId === "round-review-screen") {
      const group = getOpenGroup();
      const roundNumber = group?.activeRound ?? 1;
      const roundObj = group?.roundInfo?.[roundNumber - 1];
      const isResultsStep =
        screenId === "round-review-screen" ||
        (roundObj && roundObj.pairingsPublished && group.activeRoundView !== "pairings");
      if (roundNumber === 1) return isResultsStep ? 1 : 0;
      return isResultsStep ? 3 : 2;
    }
    return 0;
  }
  window.renderFlowProgress = function renderFlowProgressVariant() {
    $$(".flow-progress").forEach((progress) => {
      const step = progressStepFor(progress);
      const stateClass = (index) => {
        if (index < step) return "done";
        if (index === step) return "current";
        return "";
      };
      progress.innerHTML = `
        <div class="flow-progress-track">
          ${flowSteps
            .map((_, index) => {
              const state = stateClass(index);
              return `<span class="flow-progress-segment${state ? ` ${state}` : ""}" data-step="${index}"></span>`;
            })
            .join("")}
        </div>
        <div class="flow-progress-labels">
          ${flowSteps
            .map((label, index) => {
              const state = stateClass(index);
              return `<span data-step="${index}"${state ? ` class="${state}"` : ""}>${label}</span>`;
            })
            .join("")}
        </div>
      `;
    });
  };

  // ---------- Helpers for live standings ----------
  function getStandingsForGroup(group) {
    const upToRound = getStandingsUpToRound(group);
    const maxEntryRound = Math.max(1, upToRound);
    return computeStandings(group, upToRound).filter(
      (row) => (row.player.entryRound ?? 1) <= maxEntryRound,
    );
  }

  // ---------- Variant chrome / overview ----------
  window.renderOverviewCheckin = function renderOverviewCheckinVariant() {
    const group = getOpenGroup();
    const button = document.querySelector('[data-checkin-group="open"]');
    const progress = document.querySelector('[data-checkin-progress="open"]');
    const card = document.querySelector('[data-checkin-card="open"]');
    if (!group || !button || !progress || !card) return;
    card.hidden = false;
    const nameEl = card.querySelector(".group-checkin-name");
    if (nameEl) nameEl.textContent = group.name;
    const countEl = card.querySelector(".group-checkin-count");
    if (countEl) countEl.textContent = `${group.players.length} von ${group.players.length} eingecheckt`;
    const statusText = card.querySelector(".group-checkin-status span");
    if (statusText) statusText.textContent = "Gruppe fertig";
    const status = card.querySelector(".group-checkin-status");
    if (status) status.classList.add("pv-group-ready");
    progress.hidden = false;
    progress.textContent = isB ? "Bereit für Runde 1" : "Bereit für das Dashboard";
    button.hidden = false;
    button.textContent = isB ? "Erste Runde starten" : "Zum Dashboard";
    button.classList.remove("btn-outline", "btn-outline-primary");
    button.classList.add("btn-primary");
    const youthCard = document.querySelector('[data-checkin-card="jugend"]');
    if (youthCard) youthCard.hidden = true;
    const headerButton = $("#open-players-dialog");
    if (headerButton) headerButton.hidden = true;
    const footnote = $("#overview-screen .overview-footnote span");
    if (footnote) {
      footnote.textContent = isB
        ? "Die Gruppe ist fertig eingecheckt. Starte direkt mit der ersten Runde in swissly PLAY."
        : "Die Gruppe ist fertig eingecheckt. Öffne das Dashboard, um die Runden durchzuführen.";
    }
    const sectionCount = $("#overview-screen .section-title .section-count");
    if (sectionCount) sectionCount.textContent = "1 Gruppe fertig";
    const overviewNav = $("#tournament-switcher");
    if (overviewNav) overviewNav.hidden = true;
  };

  window.getCheckinStep = function getCheckinStepVariant(group) {
    return {
      label: isB ? "Erste Runde starten" : "Zum Dashboard",
      progress: isB ? "Bereit für Runde 1" : "Bereit für das Dashboard",
      action: "play",
    };
  };

  function enterBFlow() {
    const group = getOpenGroup();
    group.checked = true;
    group.rankingCreated = true;
    group.configurationConfirmed = true;
    group.inPlay = true;
    group.pendingTransfer = false;
    currentGroupId = "open";
    cockpitTab = "overview";
    if (group.roundInfo[0].status === "open") {
      startRoundForGroup("open", 1);
    } else {
      currentScreen = "round-entry";
      renderScreen();
    }
    window.scrollTo({ top: 0 });
  }

  function enterCFlow() {
    const group = getOpenGroup();
    group.checked = true;
    group.rankingCreated = true;
    group.configurationConfirmed = true;
    group.inPlay = true;
    group.pendingTransfer = false;
    currentGroupId = "open";
    currentScreen = "cockpit";
    cockpitTab = "overview";
    renderScreen();
    window.scrollTo({ top: 0 });
  }

  function startVariantEntry() {
    const label = "Winteropen Thun 2027 · Open";
    document.body.classList.add("play-mode");
    showPlayTransferOverlay(label);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = reduced ? 750 : 2000;
    window.clearTimeout(variantState.entryTimer);
    variantState.entryTimer = window.setTimeout(() => {
      variantState.entryTimer = null;
      if (isB) enterBFlow();
      else enterCFlow();
    }, wait);
  }

  window.handleCheckinGroupClick = function handleCheckinGroupClickVariant(groupId) {
    if (groupId !== "open") return;
    startVariantEntry();
  };

  function computeVariantIsPlay() {
    if (isB) {
      if (["round-entry", "round-review", "report", "success"].includes(currentScreen)) {
        if (currentScreen === "report" || currentScreen === "success") return true;
        return Boolean(getOpenGroup()?.inPlay);
      }
      return false;
    }
    if (isC) {
      if (
        ["cockpit", "round-entry", "round-review", "report", "success"].includes(
          currentScreen,
        )
      ) {
        if (currentScreen === "report" || currentScreen === "success") return true;
        return Boolean(getOpenGroup()?.inPlay);
      }
      return false;
    }
    return false;
  }
  window.computeIsPlay = computeVariantIsPlay;

  window.computePlayTabsVisible = function computePlayTabsVisibleVariant() {
    if (isB) return false;
    if (isC) {
      return currentScreen === "cockpit" && Boolean(getOpenGroup()?.inPlay);
    }
    return false;
  };

  // C dashboard states (no config/player check flow).
  window.getGroupCardState = function getGroupCardStateVariant(group) {
    if (!isC) return { title: "", task: "", hint: "", button: "", action: "none", icon: "", clickable: false };
    const roundOne = group.roundInfo[0];
    const roundTwo = group.roundInfo[1];
    if (!group.inPlay) {
      return {
        title: "Runde 1/2",
        task: "Erste Runde starten",
        hint: "Starte die erste Runde, prüfe die Paarungen und veröffentliche sie anschließend.",
        button: "Erste Runde starten",
        action: "start-round",
        round: 1,
        icon: icons.play,
        clickable: false,
      };
    }
    if (roundOne.status === "open") {
      return {
        title: "Runde 1/2",
        task: "Erste Runde starten",
        hint: "Starte die erste Runde, prüfe die Paarungen und veröffentliche sie anschließend.",
        button: "Erste Runde starten",
        action: "start-round",
        round: 1,
        icon: icons.play,
        clickable: false,
      };
    }
    if (roundOne.status === "active") {
      const inReview = group.activeRoundView === "review";
      const inPairings = !roundOne.pairingsPublished || group.activeRoundView === "pairings";
      return {
        title: "Runde 1/2",
        task: inReview
          ? "Ergebnisse prüfen"
          : inPairings
            ? "Paarungen prüfen & veröffentlichen"
            : "Runde 1 durchführen",
        hint: inReview
          ? "Prüfe die eingetragenen Ergebnisse und veröffentliche sie anschließend."
          : inPairings
            ? "Prüfe die Auslosung und veröffentliche die Paarungen, um Ergebnisse einzutragen."
            : "Führe die erste Runde durch und trage die Ergebnisse ein.",
        button: "Erste Runde fortsetzen",
        action: "continue-round",
        round: 1,
        icon: icons.play,
        clickable: false,
      };
    }
    if (roundTwo.status === "open") {
      return {
        title: "Runde 2/2",
        task: "Zweite Runde starten",
        hint: "Starte die zweite Runde, prüfe die Paarungen und veröffentliche sie anschließend.",
        button: "Zweite Runde starten",
        action: "start-round",
        round: 2,
        icon: icons.play,
        clickable: false,
      };
    }
    if (roundTwo.status === "active") {
      const inReview = group.activeRoundView === "review";
      const inPairings = !roundTwo.pairingsPublished || group.activeRoundView === "pairings";
      return {
        title: "Runde 2/2",
        task: inReview
          ? "Ergebnisse prüfen"
          : inPairings
            ? "Paarungen prüfen & veröffentlichen"
            : "Runde 2 durchführen",
        hint: inReview
          ? "Prüfe die eingetragenen Ergebnisse und veröffentliche sie anschließend."
          : inPairings
            ? "Prüfe die Auslosung und veröffentliche die Paarungen, um Ergebnisse einzutragen."
            : "Führe die zweite Runde durch und trage die Ergebnisse ein.",
        button: "Zweite Runde fortsetzen",
        action: "continue-round",
        round: 2,
        icon: icons.play,
        clickable: false,
      };
    }
    return {
      title: "Runde 2/2",
      task: "Beide Runden abgeschlossen",
      hint: "Alle Ergebnisse sind veröffentlicht. Sende jetzt den Report an swissly.",
      button: "Report absenden",
      action: "report",
      icon: icons.report,
      clickable: false,
      completed: false,
    };
  };

  // ---------- Action availability ----------
  function actionTarget(group, type) {
    if (!getActionEligibleRounds(group).length) return null;
    return defaultActionRound(group, type);
  }

  function actionTargetReason(group, type) {
    const target = actionTarget(group, type);
    if (target) return null;
    return "Keine Runde mehr offen, die noch nicht veröffentlicht oder abgeschlossen ist.";
  }

  function correctionEffectMessage(group, roundNumber) {
    const nextRound = group.roundInfo[roundNumber];
    if (!nextRound) {
      return "Letzte Runde: Die Korrektur wirkt auf Rangliste, Wertung und Report; Paarungen bleiben unverändert.";
    }
    if (nextRound.status === "open") {
      return "Das korrigierte Ergebnis wird für Rangliste und die Paarungen der nächsten Runde verwendet.";
    }
    if (nextRound.status === "completed") {
      return "Nach Ende der nächsten Runde: nur Wertungs-/Report-Korrektur; alle Paarungen bleiben unverändert.";
    }
    const roundAfterNext = group.roundInfo[roundNumber + 1];
    if (!roundAfterNext) {
      return "Die nächste Runde ist bereits gepaart und bleibt unverändert; die Korrektur wirkt auf Rangliste und Report.";
    }
    return "Die nächste Runde ist bereits gepaart: Die Korrektur wirkt auf Rangliste und die Paarung der übernächsten Runde; die laufenden Paarungen bleiben unverändert.";
  }

  // ---------- B sidebar ----------
  function renderBSidebar(group) {
    const root = $("#pv-sidebar");
    if (!root) return;
    const roundLabel = $("#pv-sidebar-round");
    if (roundLabel) {
      if (variantState.correction) {
        roundLabel.textContent = `Korrektur · Runde ${variantState.correction.roundNumber}`;
      } else if (currentScreen === "report") {
        roundLabel.textContent = "Report";
      } else if (currentScreen === "round-review") {
        roundLabel.textContent = `Runde ${group.activeRound ?? 1} · Prüfung`;
      } else if (currentScreen === "round-entry") {
        const roundObj = group.roundInfo[(group.activeRound ?? 1) - 1];
        roundLabel.textContent = roundObj?.pairingsPublished
          ? `Runde ${roundObj.number} · Ergebnisse`
          : `Runde ${roundObj?.number ?? 1} · Paarungen`;
      } else {
        roundLabel.textContent = `${group.players.length} Teilnehmer · ${group.rounds} Runden`;
      }
    }
    $$(".pv-sidebar-nav-item", root).forEach((item) => {
      item.classList.toggle("active", item.dataset.pvPanel === variantState.bSidebarPanel);
    });
    $$("[data-pv-sidebar-mode]", root).forEach((button) => {
      button.classList.toggle("active", button.dataset.pvSidebarMode === variantState.bSidebarMode);
    });
    syncFlowModeButtons();
    const body = $("#pv-sidebar-body");
    if (!body) return;
    if (variantState.bSidebarPanel === "standings") {
      const rows = getStandingsForGroup(group);
      const startNumbers = getStartNumberMap(group);
      const upToRound = getStandingsUpToRound(group);
      const roundLabelText =
        upToRound > 0 ? `Stand nach Runde ${upToRound}` : "Stand vor Runde 1";
      body.innerHTML = `
        <div class="pv-sidebar-panel">
          <div class="pv-sidebar-panel-head">
            <h2>Rangliste</h2>
            <span>${roundLabelText}</span>
          </div>
          <p class="pv-standings-context">Wertung: Buchholz</p>
          <table class="pv-standings-table">
            <thead>
              <tr><th class="pv-col-rg">Rg.</th><th class="pv-num pv-col-start" title="Startnummer">Startnr.</th><th class="pv-col-name">Name</th><th class="pv-num pv-col-elo" title="Wertungszahl (Elo)">Elo</th><th class="pv-num pv-col-pts">Pkt.</th><th class="pv-num pv-col-buchholz">Buchholz</th></tr>
            </thead>
            <tbody>
              ${
                rows.length
                  ? rows
                      .map(
                        (row, index) => `
                          <tr>
                            <td class="pv-num pv-col-rg">${index + 1}</td>
                            <td class="pv-num pv-col-start">${startNumbers.get(row.player.name) ?? "–"}</td>
                            <td class="pv-col-name">
                              <button type="button" class="pv-standing-name" data-player-name="${esc(row.player.name)}" data-player-group="open" title="${esc(row.player.name)} · Spieleransicht öffnen">
                                ${esc(row.player.name)}
                              </button>
                            </td>
                            <td class="pv-num">${esc(row.player.elo ?? "–")}</td>
                            <td class="pv-num pv-points">${formatPoints(row.points)}</td>
                            <td class="pv-num">${formatPoints(row.buchholz)}</td>
                          </tr>
                        `,
                      )
                      .join("")
                  : `<tr><td colspan="6" class="ranking-empty">Noch keine Teilnehmer.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      `;
      return;
    }
    if (variantState.bSidebarPanel === "info") {
      body.innerHTML = `
        <div class="pv-sidebar-panel">
          <div class="pv-sidebar-panel-head">
            <h2>Turnierinfos</h2>
            <span>schreibgeschützt</span>
          </div>
          ${readOnlyInfoSections()}
        </div>
      `;
      return;
    }
    if (variantState.bSidebarPanel === "prints") {
      body.innerHTML = `
        <div class="pv-sidebar-panel">
          <div class="pv-sidebar-panel-head">
            <h2>Ausdrucke</h2>
            <span>Prototyp</span>
          </div>
          <div class="pv-print-list">
            ${printOptionsMarkup(group, "pv-print-item")}
          </div>
          <p class="pv-action-hint">
            Wähle einen Ausdruck für die Gruppe ${esc(group.name)}. Nicht verfügbare
            Ausdrucke werden deaktiviert, bis die Runde bereit ist.
          </p>
        </div>
      `;
      return;
    }
    const eligible = getActionEligibleRounds(group);
    const addMode = isRoundOneNotRunning(group);
    const target = defaultActionRound(group, addMode ? "add-player" : "late-entry");
    const canAdd = eligible.length > 0 && group.candidates.length > 0;
    const canLate = !addMode && eligible.length > 0 && group.candidates.length > 0;
    const canBye = eligible.some(
      (roundNumber) => eligiblePlayersForAction(group, "bye", roundNumber).length > 0,
    );
    const canWithdraw = eligible.some(
      (roundNumber) =>
        eligiblePlayersForAction(group, "withdraw", roundNumber).length > 0,
    );
    const canCorrect = hasAnyCorrectionCandidate(group);
    const addTitle = addMode ? "Spieler hinzufügen" : "Late Entry registrieren";
    const addSub = addMode
      ? "Runde wählbar · aus offiziellen Meldungen"
      : target
        ? "Runde wählbar · aus offiziellen Meldungen"
        : actionTargetReason(group, "late-entry");
    const addAction = addMode ? "add-player" : "late-entry";
    const addDisabled = addMode ? !canAdd : !canLate;
    const roundHead = eligible.length > 1
      ? "Runde wählbar"
      : eligible.length === 1
        ? `Runde ${eligible[0]} wählbar`
        : "Keine offene Runde";
    body.innerHTML = `
      <div class="pv-sidebar-panel">
        <div class="pv-sidebar-panel-head">
          <h2>Aktionen</h2>
          <span>${roundHead}</span>
        </div>
        <div class="pv-action-list">
          ${
            addMode
              ? `<button class="pv-action-btn" type="button" data-pv-action="board-color">
            ${icons.color}
            <span class="pv-action-text">
              <span class="pv-action-title">Farbe am Brett 1 ändern</span>
              <span class="pv-action-sub">${esc(boardOneColorSummary(group))}</span>
            </span>
          </button>`
              : ""
          }
          <button class="pv-action-btn" type="button" data-pv-action="${addAction}" ${addDisabled ? "disabled" : ""}>
            ${addMode ? icons.userPlus : icons.logIn}
            <span class="pv-action-text">
              <span class="pv-action-title">${addTitle}</span>
              <span class="pv-action-sub">${esc(addSub)}</span>
            </span>
          </button>
          <button class="pv-action-btn" type="button" data-pv-action="bye" ${canBye ? "" : "disabled"}>
            ${icons.bye}
            <span class="pv-action-text">
              <span class="pv-action-title">Bye registrieren</span>
              <span class="pv-action-sub">${eligible.length ? "Runde wählen · ½ Punkt (aus swissly)" : "Keine offene Runde"}</span>
            </span>
          </button>
          <button class="pv-action-btn" type="button" data-pv-action="withdraw" ${canWithdraw ? "" : "disabled"}>
            ${icons.withdraw}
            <span class="pv-action-text">
              <span class="pv-action-title">Rückzug registrieren</span>
              <span class="pv-action-sub">${eligible.length ? "Ab gewählter Runde · bisherige Ergebnisse bleiben" : "Keine offene Runde"}</span>
            </span>
          </button>
          <button class="pv-action-btn" type="button" data-pv-action="correct" ${canCorrect ? "" : "disabled"}>
            ${icons.edit}
            <span class="pv-action-text">
              <span class="pv-action-title">Daten korrigieren</span>
              <span class="pv-action-sub">${canCorrect ? "Ergebnisse aller Runden bearbeiten" : "Noch keine Ergebnisse vorhanden"}</span>
            </span>
          </button>
        </div>
        <p class="pv-action-hint">
          Wähle Aktion, Runde und Spieler:in. Noch nicht veröffentlichte Runden werden bei
          Bedarf neu generiert; laufende und veröffentlichte Runden bleiben unverändert.
        </p>
      </div>
    `;
  }

  function syncBSidebarState(group) {
    if (!isB) return;
    const visible =
      ["round-entry", "round-review", "report"].includes(currentScreen) &&
      Boolean(group?.inPlay);
    document.body.classList.toggle("pv-has-sidebar", visible);
    if (!visible) {
      document.body.classList.remove("pv-drawer-open");
      const backdrop = $("#pv-sidebar-backdrop");
      if (backdrop) backdrop.hidden = true;
      return;
    }
    document.body.classList.toggle(
      "pv-sidebar-mode-fixed",
      variantState.bSidebarMode === "fixed",
    );
    document.body.classList.toggle(
      "pv-sidebar-mode-collapsible",
      variantState.bSidebarMode === "collapsible",
    );
    document.body.classList.toggle(
      "pv-sidebar-collapsed",
      variantState.bSidebarMode === "collapsible" && variantState.bSidebarCollapsed,
    );
    const backdrop = $("#pv-sidebar-backdrop");
    if (backdrop) backdrop.hidden = !document.body.classList.contains("pv-drawer-open");
    renderBSidebar(group);
  }

  function setBAccordionPanel(panel) {
    variantState.bSidebarPanel = panel;
    if (variantState.bSidebarMode === "collapsible" && variantState.bSidebarCollapsed) {
      variantState.bSidebarCollapsed = false;
    }
    renderScreen();
  }

  // ---------- C dashboard ----------
  function setupCActionsMenu() {
    if (!isC) return;
    const admin = document.querySelector("[data-group-admin='open']");
    if (!admin) return;
    const card = admin.closest(".group-phase-card");
    const header = card?.querySelector(".group-phase-header");
    admin.classList.add("pv-card-actions");
    admin.innerHTML = `
      <button class="pv-card-actions-trigger" id="pv-c-actions-trigger" type="button" aria-expanded="false" aria-controls="pv-c-actions-menu">
        ${icons.actions}
        <span>Aktionen</span>
        ${icons.chevron}
      </button>
      <div class="pv-card-actions-menu" id="pv-c-actions-menu" role="menu" hidden>
        <button type="button" role="menuitem" data-pv-action="board-color">${icons.color} Farbe am Brett 1 ändern</button>
        <div class="pv-card-actions-sep"></div>
        <button type="button" role="menuitem" data-pv-action="add-player">${icons.userPlus} Spieler hinzufügen</button>
        <button type="button" role="menuitem" data-pv-action="late-entry">${icons.logIn} Late Entry registrieren</button>
        <div class="pv-card-actions-sep"></div>
        <button type="button" role="menuitem" data-pv-action="bye">${icons.bye} Bye registrieren</button>
        <button type="button" role="menuitem" data-pv-action="withdraw">${icons.withdraw} Rückzug registrieren</button>
        <div class="pv-card-actions-sep"></div>
        <button type="button" role="menuitem" data-pv-action="correct">${icons.edit} Daten korrigieren</button>
      </div>
    `;
    if (header) {
      let controls = header.querySelector(".pv-c-card-controls");
      if (!controls) {
        controls = document.createElement("div");
        controls.className = "pv-c-card-controls";
        const startButton = header.querySelector(".group-start-button");
        if (startButton) controls.appendChild(startButton);
        controls.appendChild(admin);
        header.appendChild(controls);
      }
      if (!controls.querySelector("#pv-print-dashboard")) {
        const printWrap = document.createElement("div");
        printWrap.className = "pv-print-dropdown pv-c-print-dropdown";
        printWrap.id = "pv-print-dashboard";
        printWrap.innerHTML = `
          <button class="btn btn-outline pv-print-trigger" type="button" aria-expanded="false" aria-haspopup="menu">
            ${icons.printer}
            <span>Ausdrucke</span>
            ${icons.chevron}
          </button>
          <div class="pv-print-menu" role="menu" hidden></div>
        `;
        controls.appendChild(printWrap);
      }
    }
    const trigger = $("#pv-c-actions-trigger", admin);
    if (trigger) {
      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        const menu = $("#pv-c-actions-menu");
        if (!menu) return;
        const open = menu.hidden;
        menu.hidden = !open;
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    const menu = $("#pv-c-actions-menu", admin);
    if (menu) {
      menu.addEventListener("click", (event) => {
        const action = event.target.closest("[data-pv-action]");
        if (!action || action.disabled) return;
        event.stopPropagation();
        closeCActionMenu();
        openActionPopover(action.dataset.pvAction);
      });
    }
  }

  function closeCActionMenu() {
    const menu = $("#pv-c-actions-menu");
    const trigger = $("#pv-c-actions-trigger");
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }

  function setupCStandingsPrintControl() {
    if (!isC) return;
    const head = document.querySelector("#cockpit-standings .section-head");
    if (!head || head.querySelector("#pv-print-standings")) return;
    const wrap = document.createElement("div");
    wrap.className = "pv-print-dropdown pv-c-print-dropdown";
    wrap.id = "pv-print-standings";
    wrap.innerHTML = `
      <button class="btn btn-outline pv-print-trigger" type="button" aria-expanded="false" aria-haspopup="menu">
        ${icons.printer}
        <span>Ausdrucke</span>
        ${icons.chevron}
      </button>
      <div class="pv-print-menu" role="menu" hidden></div>
    `;
    head.appendChild(wrap);
  }

  // ---------- Feature: classic vs. simplified pairings/results view ----------
  function setupPairingViewFeature() {
    $$("#pairing-view-switch, #review-pairing-view-switch").forEach((switcher) => {
      switcher.classList.add("pv-view-switch");
      const classic = switcher.querySelector('[data-pairing-view="chessresults"]');
      if (classic) {
        classic.innerHTML = `${icons.table}<span class="pv-view-label">Klassisch</span>`;
        classic.title = "Klassische Turniertabelle mit Titeln, Elo und Punkten";
        classic.setAttribute("aria-label", "Klassisch: Turniertabelle");
      }
      const simple = switcher.querySelector('[data-pairing-view="list"]');
      if (simple) {
        simple.innerHTML = `
          ${icons.list}
          <span class="pv-view-label">Vereinfacht</span>
          <span class="pv-view-badge">Neu</span>
        `;
        simple.title =
          "Vereinfachte Listenansicht – kompakter Überblick für die schnelle Ergebniseingabe";
        simple.setAttribute("aria-label", "Vereinfacht (neu): Listenansicht");
      }
      const label = switcher.closest(".proto-switch-group")?.querySelector(".proto-switch-label");
      if (label) label.textContent = "Ansicht";
      if (classic && simple && switcher.firstElementChild === simple) {
        switcher.append(classic, simple);
      }
    });
  }

  function syncPairingViewFeatureState() {
    $$(".pv-view-switch button[data-pairing-view]").forEach((button) => {
      const active = button.dataset.pairingView === protoState.pairingView;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncCCardStandingsExpanded(card) {
    const expanded = variantState.cCardStandingsExpanded;
    $$("[data-pv-more-row]", card).forEach((row) => {
      row.hidden = !expanded;
    });
    const toggle = $("[data-pv-card-standings-toggle]", card);
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    const label = $(".pv-card-standings-toggle-label", toggle);
    if (label) {
      label.textContent = expanded
        ? "Weniger anzeigen"
        : `Alle ${toggle.dataset.pvTotalRows ?? ""} Spieler:innen anzeigen`;
    }
  }

  function renderCardStandings(card, group) {
    let section = card.querySelector(".pv-card-standings");
    if (!section) {
      section = document.createElement("section");
      section.className = "pv-card-standings";
      const body = card.querySelector(".group-phase-body");
      if (body) body.insertAdjacentElement("afterend", section);
      else card.appendChild(section);
    }
    const upToRound = getStandingsUpToRound(group);
    const roundLabelText =
      upToRound > 0 ? `Stand nach Runde ${upToRound}` : "Stand vor Runde 1";
    const { count, html } = standingsTableRowsMarkup(group, upToRound, {
      collapseAfter: 5,
      emptyText: "Noch keine Teilnehmer.",
    });
    const expanded = variantState.cCardStandingsExpanded;
    const tableId = `pv-card-standings-rows-${groupIdOf(group)}`;
    section.setAttribute("aria-labelledby", `pv-card-standings-title-${groupIdOf(group)}`);
    section.innerHTML = `
      <div class="pv-card-standings-head">
        <h3 id="pv-card-standings-title-${groupIdOf(group)}">Rangliste</h3>
        <span>${roundLabelText} · Wertung: Buchholz</span>
      </div>
      <div class="participants-card standings-card pv-card-standings-card">
        <table>
          <caption class="sr-only">Rangliste Gruppe ${esc(group.name)}</caption>
          <thead>
            <tr>
              <th class="num-cell">Rg.</th>
              <th class="num-cell" data-pv-start-col title="Startnummer">Startnr.</th>
              <th>Name</th>
              <th class="num-cell" data-pv-rating-col title="Wertungszahl (Elo)">Elo</th>
              <th class="num-cell">Pkt.</th>
              <th class="num-cell" title="Buchholz: Summe der Punkte der Gegner">Buchholz</th>
            </tr>
          </thead>
          <tbody id="${tableId}">${html}</tbody>
        </table>
      </div>
      ${
        count > 5
          ? `
            <button
              class="pv-card-standings-toggle"
              type="button"
              data-pv-card-standings-toggle
              data-pv-total-rows="${count}"
              aria-expanded="${expanded ? "true" : "false"}"
              aria-controls="${tableId}"
            >
              <span class="pv-card-standings-toggle-label">${
                expanded ? "Weniger anzeigen" : `Alle ${count} Spieler:innen anzeigen`
              }</span>
              ${icons.chevron}
            </button>
          `
          : ""
      }
    `;
  }

  function decorateCDashboard(group) {
    if (!isC || currentScreen !== "cockpit") return;
    const card = $("#cockpit-card-open");
    if (!card) return;
    const admin = card.querySelector("[data-group-admin='open']");
    const allRoundsCompleted = group.roundInfo.every(
      (roundObj) => roundObj.status === "completed",
    );
    if (admin) {
      admin.hidden = !(group.inPlay && !allRoundsCompleted);
      admin.classList.add("pv-card-actions");
    }
    const roundList = card.querySelector(".group-round-list");
    if (roundList) roundList.hidden = true;
    const cardPrintActions = card.querySelector(".card-print-actions");
    if (cardPrintActions) cardPrintActions.hidden = true;
    const eligible = getActionEligibleRounds(group);
    const addBtn = card.querySelector('[data-pv-action="add-player"]');
    const lateBtn = card.querySelector('[data-pv-action="late-entry"]');
    const byeBtn = card.querySelector('[data-pv-action="bye"]');
    const withdrawBtn = card.querySelector('[data-pv-action="withdraw"]');
    const correctBtn = card.querySelector('[data-pv-action="correct"]');
    const boardColorBtn = card.querySelector('[data-pv-action="board-color"]');
    const addMode = isRoundOneNotRunning(group);
    if (boardColorBtn) boardColorBtn.hidden = !addMode;
    if (addBtn) {
      addBtn.hidden = !addMode;
      addBtn.disabled =
        !addMode || !eligible.length || group.candidates.length === 0;
    }
    if (lateBtn) {
      lateBtn.hidden = addMode;
      lateBtn.disabled =
        addMode || !eligible.length || group.candidates.length === 0;
    }
    const canBye = eligible.some(
      (roundNumber) => eligiblePlayersForAction(group, "bye", roundNumber).length > 0,
    );
    const canWithdraw = eligible.some(
      (roundNumber) =>
        eligiblePlayersForAction(group, "withdraw", roundNumber).length > 0,
    );
    if (byeBtn) byeBtn.disabled = !canBye;
    if (withdrawBtn) withdrawBtn.disabled = !canWithdraw;
    if (correctBtn) correctBtn.disabled = !hasAnyCorrectionCandidate(group);
    $$(".group-round-row", card).forEach((row, index) => {
      const roundObj = group.roundInfo[index];
      if (!roundObj) return;
      if (roundObj.status === "active" && group.activeRoundView === "review") {
        row.querySelector(".round-status").textContent = "Ergebnisse prüfen";
      }
    });
    const printPairings = card.querySelector("[data-print-pairings-group]");
    if (printPairings) printPairings.hidden = group.roundInfo[0].status === "open";
    const printDropdown = card.querySelector("#pv-print-dashboard");
    if (printDropdown) updatePrintDropdown(printDropdown, group);
    const allDone = group.roundInfo.every((roundObj) => roundObj.status === "completed");
    const finishBtn = $("#finish-tournament-button");
    if (finishBtn) finishBtn.hidden = true;
    const round2Button = card.querySelector(".group-start-button");
    if (round2Button && allDone) {
      round2Button.dataset.action = "report";
      round2Button.hidden = false;
    }
    renderCardStandings(card, group);
  }

  window.renderCockpitGroups = function renderCockpitGroupsVariant() {
    originalRenderCockpitGroups();
    if (isC) decorateCDashboard(getOpenGroup());
    if (isB) {
      const admin = document.querySelector("[data-group-admin='open']");
      if (admin) admin.hidden = true;
    }
  };

  // ---------- Round screen decorations ----------
  function updateButtonLabel(button, label) {
    if (!button) return;
    const svg = button.querySelector("svg");
    button.innerHTML = `${esc(label)}${svg ? svg.outerHTML : ""}`;
  }

  function setCorrectionBanner(banner, visible, text) {
    if (!banner) return;
    banner.hidden = !visible;
    if (visible) {
      const span = banner.querySelector("span:last-child");
      if (span) span.textContent = text;
    }
  }

  function decorateRoundEntryScreen() {
    const group = getOpenGroup();
    const roundNumber = group?.activeRound;
    const roundObj = roundNumber ? group.roundInfo[roundNumber - 1] : null;
    if (!roundObj) return;
    const back = $("#entry-back-to-cockpit");
    if (back) {
      back.hidden = isB;
      if (isC) updateButtonLabel(back, "Zurück zum Dashboard");
    }
    const reviewButton = $("#review-results-button");
    if (reviewButton) {
      updateButtonLabel(
        reviewButton,
        variantState.skipReview && !variantState.correction
          ? "Ergebnisse veröffentlichen"
          : "Ergebnisse bestätigen",
      );
    }
    refreshPrintDropdown("print-pairings-button", "pv-print-entry", group);
    const regenerate = $("#regenerate-pairings-button");
    if (regenerate) regenerate.hidden = true;
    const editPairings = $("#edit-pairings-button");
    if (editPairings) editPairings.hidden = true;
    const cancelEdit = $("#cancel-pairing-edit-button");
    if (cancelEdit) cancelEdit.hidden = true;
    const saveEdit = $("#save-pairing-edit-button");
    if (saveEdit) saveEdit.hidden = true;
    const switches = $("#pairing-view-switch")?.closest(".proto-page-switches");
    if (switches) switches.hidden = Boolean(roundObj.manualEditing);
    const correction =
      variantState.correction &&
      variantState.correction.roundNumber === roundNumber
        ? variantState.correction
        : null;
    setByeNote($("#round-entry-bye"), roundObj);
    if (correction) {
      const text = `Daten korrigieren – Runde ${roundNumber}`;
      const heading = $("#round-entry-heading");
      const title = $("#round-entry-title");
      if (heading) heading.textContent = text;
      if (title) title.textContent = text;
    }
    setCorrectionBanner(
      $("#pv-correction-banner-entry"),
      Boolean(correction),
      correction
        ? `Daten korrigieren – Runde ${roundNumber}. ${correctionEffectMessage(group, roundNumber)} Bestätige die Ergebnisse, um zurück zur Prüfung zu gelangen.`
        : "",
    );
    syncPairingViewFeatureState();
  }

  function decorateRoundReviewScreen() {
    const group = getOpenGroup();
    const roundNumber = group?.activeRound;
    const roundObj = roundNumber ? group.roundInfo[roundNumber - 1] : null;
    if (!roundObj) return;
    const back = $("#review-back-to-cockpit");
    if (back) {
      back.hidden = isB;
      if (isC) updateButtonLabel(back, "Zurück zum Dashboard");
    }
    const editResults = $("#edit-results-button");
    if (editResults) editResults.hidden = isB;
    const correction =
      variantState.correction &&
      variantState.correction.roundNumber === roundNumber
        ? variantState.correction
        : null;
    setByeNote($("#round-review-bye"), roundObj);
    const reviewStandingsMeta = $("#review-standings-meta");
    if (reviewStandingsMeta) {
      reviewStandingsMeta.textContent = `Stand nach Runde ${roundNumber} · Wertung: Buchholz`;
    }
    refreshPrintDropdown("print-results-button", "pv-print-review", group);
    syncPairingViewFeatureState();
    const completedCorrection = Boolean(correction) && roundObj.status === "completed";
    const label = $("#finish-round-label");
    if (label) {
      label.textContent = completedCorrection
        ? "Korrektur übernehmen"
        : "Ergebnisse veröffentlichen";
    }
    const heading = $("#round-review-heading");
    if (heading) {
      heading.textContent = correction
        ? `Korrektur prüfen – Runde ${roundNumber}`
        : `Ergebnisse prüfen – Runde ${roundNumber}`;
    }
    setCorrectionBanner(
      $("#pv-correction-banner-review"),
      Boolean(correction),
      correction
        ? `Korrektur prüfen – Runde ${roundNumber}. ${correctionEffectMessage(group, roundNumber)} ${
            completedCorrection
              ? "Mit „Korrektur übernehmen“ wird die Änderung gespeichert."
              : "Mit „Ergebnisse veröffentlichen“ werden die korrigierten Ergebnisse übernommen und veröffentlicht."
          }`
        : "",
    );
  }

  window.renderRoundEntryScreen = function renderRoundEntryScreenVariant() {
    originalRenderRoundEntryScreen();
    decorateRoundEntryScreen();
    if (isB) {
      const group = getOpenGroup();
      if (group) renderBSidebar(group);
    }
  };
  window.renderRoundReviewScreen = function renderRoundReviewScreenVariant() {
    originalRenderRoundReviewScreen();
    decorateRoundReviewScreen();
    if (isB) {
      const group = getOpenGroup();
      if (group) renderBSidebar(group);
    }
  };

  // ---------- Popover / prompt ----------
  function showPopover(mode) {
    const popover = $("#pv-popover");
    const backdrop = $("#pv-popover-backdrop");
    if (!popover || !backdrop) return;
    popover.classList.toggle("pv-popover--anchored", mode === "anchored");
    popover.classList.toggle("pv-popover--modal", mode !== "anchored");
    popover.hidden = false;
    backdrop.hidden = false;
  }

  function closePopover() {
    const popover = $("#pv-popover");
    const backdrop = $("#pv-popover-backdrop");
    if (popover) popover.hidden = true;
    if (backdrop) backdrop.hidden = true;
    variantState.actionPopover = null;
    variantState.prompt = null;
  }

  function openPrompt({ kicker, title, message, confirmLabel, onConfirm, modal = false }) {
    variantState.actionPopover = null;
    variantState.prompt = { onConfirm };
    $("#pv-popover-kicker").textContent = kicker;
    $("#pv-popover-title").textContent = title;
    $("#pv-popover-body").innerHTML = `<p>${esc(message)}</p>`;
    $("#pv-popover-actions").innerHTML = `
      <button class="btn btn-outline" type="button" data-pv-popover-cancel>Abbrechen</button>
      <button class="btn btn-primary" type="button" data-pv-popover-confirm>${esc(confirmLabel)}</button>
    `;
    showPopover(modal || isC ? "modal" : "anchored");
  }

  function actionTitle(type) {
    return {
      "add-player": "Spieler hinzufügen",
      "late-entry": "Late Entry registrieren",
      bye: "Bye registrieren",
      withdraw: "Rückzug registrieren",
      correct: "Daten korrigieren",
      "board-color": "Farbe am Brett 1 ändern",
    }[type];
  }

  function actionNeedsRound(type) {
    return type === "bye" || type === "withdraw" || type === "late-entry";
  }

  function actionTopNote(group, type, target) {
    if (type === "board-color") {
      const roundOne = group.roundInfo[0];
      const previewReady =
        roundOne && roundOne.status !== "open" && roundOne.pairings?.length;
      return `<p class="pv-popover-note">${
        previewReady
          ? `Aktuell an Brett 1: <strong>${esc(boardOneColorSummary(group))}</strong>.`
          : "Die Auswahl wird beim Start der ersten Runde angewendet."
      } Standard ist <strong>zufällig</strong>.</p>`;
    }
    if (type === "bye") {
      return target
        ? `<p class="pv-popover-note">Bye für Runde ${target} · <strong>½ Punkt</strong> (aus swissly übernommen, nicht änderbar).</p>`
        : `<p class="pv-popover-note">Wähle die Runde und danach die Spieler:in für das Bye. Das Bye zählt <strong>½ Punkt</strong> (aus swissly übernommen, nicht änderbar).</p>`;
    }
    if (type === "withdraw") {
      return target
        ? `<p class="pv-popover-note">Rückzug ab Runde ${target}. Bereits gespielte Ergebnisse bleiben bestehen; künftige und ungespielte Runden werden nicht gepaart (FIDE C.04.2 §3.2).</p>`
        : `<p class="pv-popover-note">Wähle die Runde, ab der die Spieler:in zurückgezogen wird. Bereits gespielte Ergebnisse bleiben bestehen; künftige und ungespielte Runden werden nicht gepaart (FIDE C.04.2 §3.2).</p>`;
    }
    if (type === "add-player") {
      return `<p class="pv-popover-note">Neue:r Spieler:in für Runde 1. Wähle eine Person aus den offiziellen Meldungen.</p>`;
    }
    if (type === "late-entry") {
      return target
        ? `<p class="pv-popover-note">Late Entry ab Runde ${target}. Frühere Runden bleiben unangetastet; eine laufende Ergebniseingabe wird nicht neu generiert.</p>`
        : `<p class="pv-popover-note">Wähle die Runde und danach die Spieler:in aus den offiziellen Meldungen. Frühere Runden bleiben unangetastet; eine laufende Ergebniseingabe wird nicht neu generiert.</p>`;
    }
    return `<p class="pv-popover-note">Wähle die Runde, deren Ergebnisse du korrigieren möchtest. Es gelten die Regeln aus FIDE C.04.2.</p>`;
  }

  function choiceMarkup(name, title, sub, meta, selected) {
    return `
      <button class="pv-choice ${selected ? "selected" : ""}" type="button" data-pv-choice="${esc(name)}" aria-pressed="${selected ? "true" : "false"}">
        <span class="pv-choice-main">
          <strong>${esc(title)}</strong>
          <span>${esc(sub)}</span>
        </span>
        ${meta ? `<span class="pv-choice-meta">${esc(meta)}</span>` : ""}
      </button>
    `;
  }

  function roundChoiceMarkup(group, state) {
    return group.roundInfo
      .map((roundObj) => {
        const eligible =
          roundObj.status === "open" ||
          (roundObj.status === "active" && !roundObj.pairingsPublished);
        const selected =
          eligible && state.round === roundObj.number;
        return `
          <button
            class="pv-choice pv-round-choice ${selected ? "selected" : ""}"
            type="button"
            data-pv-round-choice="${roundObj.number}"
            aria-pressed="${selected ? "true" : "false"}"
            ${eligible ? "" : "disabled"}
          >
            <span class="pv-choice-main">
              <strong>Runde ${roundObj.number}</strong>
              <span>${esc(roundStatusLabel(roundObj))}</span>
            </span>
            <span class="pv-choice-meta">${eligible ? "wählbar" : "nicht wählbar"}</span>
          </button>
        `;
      })
      .join("");
  }

  function actionChoices(group, state) {
    if (state.type === "add-player" || state.type === "late-entry") {
      return group.candidates.map((player) =>
        choiceMarkup(
          player.name,
          `${player.title ? `${player.title} ` : ""}${player.name}`,
          `${player.club} · ${String(player.fed).toUpperCase()}`,
          `Elo ${player.elo}`,
          state.selected === player.name,
        ),
      );
    }
    if (state.type === "bye" || state.type === "withdraw") {
      if (!state.round) return [];
      return eligiblePlayersForAction(group, state.type, state.round).map((player) =>
        choiceMarkup(
          player.name,
          `${player.title ? `${player.title} ` : ""}${player.name}`,
          `${player.club} · ${String(player.fed).toUpperCase()}`,
          `Elo ${player.elo}`,
          state.selected === player.name,
        ),
      );
    }
    return [];
  }

  function renderActionPopover() {
    const state = variantState.actionPopover;
    if (!state) return;
    const group = getOpenGroup();
    const target = state.round;
    $("#pv-popover-kicker").textContent = `Aktion · ${group.name}`;
    $("#pv-popover-title").textContent = actionTitle(state.type);
    const body = $("#pv-popover-body");
    const actions = $("#pv-popover-actions");
    if (state.type === "board-color") {
      const roundOne = group.roundInfo[0];
      const pairing =
        roundOne && roundOne.status !== "open" ? roundOne.pairings?.[0] : null;
      const top = getBoardOneTopPlayer(group, pairing);
      const preference = getBoardOneColorPreference(group);
      const selected = state.selected ?? preference;
      const topSub = top ? top.name : "Wird beim Paaren angewendet";
      body.innerHTML = `
        ${actionTopNote(group, state.type, null)}
        <div class="pv-form-section">
          <div class="pv-form-label">Farbe an Brett 1</div>
          <div class="pv-choice-list">
            ${choiceMarkup("random", "Zufällig", "Standard – Farbe wird zufällig ausgelost", "Standard", selected === "random")}
            ${choiceMarkup("top-white", "Oberer Spieler erhält Weiß", topSub, "Weiß", selected === "top-white")}
            ${choiceMarkup("top-black", "Oberer Spieler erhält Schwarz", topSub, "Schwarz", selected === "top-black")}
          </div>
        </div>
      `;
      actions.innerHTML = `
        <button class="btn btn-outline" type="button" data-pv-popover-cancel>Abbrechen</button>
        <button class="btn btn-primary" type="button" data-pv-popover-confirm>Farbe ändern</button>
      `;
      showPopover(isB ? "anchored" : "modal");
      return;
    }
    if (state.type === "correct") {
      const rounds = group.roundInfo.filter(
        (roundObj) =>
          roundObj.status === "completed" ||
          (roundObj.status === "active" && roundObj.pairingsPublished),
      );
      body.innerHTML = `
        ${actionTopNote(group, state.type, null)}
        ${
          rounds.length
            ? `<div class="pv-choice-list">
                ${rounds
                  .map((roundObj) =>
                    choiceMarkup(
                      String(roundObj.number),
                      `Runde ${roundObj.number}`,
                      roundObj.status === "completed"
                        ? "Abgeschlossen"
                        : "In Bearbeitung / Ergebnisse veröffentlicht",
                      `${roundObj.pairings.filter((pairing) => pairing.result).length} Ergebnisse`,
                      false,
                    ),
                  )
                  .join("")}
              </div>`
            : `<p class="pv-popover-note">Noch keine Ergebnisse vorhanden.</p>`
        }
      `;
      actions.innerHTML = `<button class="btn btn-outline" type="button" data-pv-popover-cancel>Abbrechen</button>`;
      showPopover(isB ? "anchored" : "modal");
      return;
    }

    const needsRound = actionNeedsRound(state.type);
    const roundSection = needsRound
      ? `
        <div class="pv-form-section">
          <div class="pv-form-label">Runde wählen</div>
          <div class="pv-choice-list pv-round-list">${roundChoiceMarkup(group, state)}</div>
        </div>
      `
      : "";
    const choices = actionChoices(group, state);
    let choicesHtml = choices.join("");
    if (!choices.length) {
      let emptyText = "Keine geeigneten Spieler:innen verfügbar.";
      if (state.type === "add-player" || state.type === "late-entry") {
        emptyText = "Keine offenen offiziellen Meldungen verfügbar.";
      } else if (needsRound && !state.round) {
        emptyText = "Wähle zuerst eine Runde, um passende Spieler:innen zu sehen.";
      }
      choicesHtml = `<p class="pv-popover-note">${emptyText}</p>`;
    }
    const playerLabel =
      state.type === "add-player" || state.type === "late-entry"
        ? "Spieler:in aus offiziellen Meldungen"
        : "Spieler:in wählen";
    const canConfirm = Boolean(state.selected) && (!needsRound || Boolean(state.round));
    body.innerHTML = `
      ${actionTopNote(group, state.type, target)}
      ${roundSection}
      <div class="pv-form-section">
        <div class="pv-form-label">${playerLabel}</div>
        <div class="pv-choice-list">${choicesHtml}</div>
      </div>
    `;
    const confirmLabel =
      state.type === "add-player"
        ? "Spieler hinzufügen"
        : state.type === "late-entry"
          ? "Late Entry registrieren"
          : state.type === "bye"
            ? "Bye registrieren"
            : "Rückzug registrieren";
    actions.innerHTML = `
      <button class="btn btn-outline" type="button" data-pv-popover-cancel>Abbrechen</button>
      <button class="btn btn-primary" type="button" data-pv-popover-confirm ${canConfirm ? "" : "disabled"}>
        ${confirmLabel}
      </button>
    `;
    showPopover(isB ? "anchored" : "modal");
  }

  function openActionPopover(type) {
    const group = getOpenGroup();
    if (type === "board-color" && !isRoundOneNotRunning(group)) {
      showToast("Farbe an Brett 1 kann nur vor der ersten Runde geändert werden.");
      return;
    }
    if (type !== "correct" && type !== "board-color" && !actionTarget(group, type)) {
      showToast(`${group.name}: ${actionTargetReason(group, type)}`);
      return;
    }
    if (type === "correct" && !hasAnyCorrectionCandidate(group)) {
      showToast("Noch keine Ergebnisse vorhanden, die korrigiert werden können.");
      return;
    }
    variantState.actionPopover = {
      type,
      round: type === "add-player" || type === "board-color" ? 1 : null,
      selected: type === "board-color" ? getBoardOneColorPreference(group) : null,
    };
    variantState.prompt = null;
    renderActionPopover();
  }

  function refreshPairingsForRound(group, roundNumber) {
    const roundObj = group.roundInfo[roundNumber - 1];
    if (!roundObj) return;
    const created = createRoundPairingsForGroup(group, roundNumber);
    roundObj.pairings = created.pairings;
    roundObj.bye = created.bye;
    roundObj.requestedByes = created.requestedByes ?? [];
    roundObj.needsRegeneration = false;
    roundObj.pairingsPublished = false;
    roundObj.manualEditing = false;
    roundObj.manualOverride = false;
    group.activeRound = roundNumber;
    if (currentScreen === "cockpit") {
      group.activeRoundView = "pairings";
    } else {
      currentScreen = "round-entry";
      group.activeRoundView = "pairings";
    }
  }

  function commitPairingMutation(targetRound, mutation, message, affectsPairings = true) {
    const group = getOpenGroup();
    const roundObj = targetRound ? group.roundInfo[targetRound - 1] : null;
    const needsPrompt =
      affectsPairings &&
      roundObj &&
      roundObj.status === "active" &&
      !roundObj.pairingsPublished;
    const apply = () => {
      mutation();
      if (roundObj) {
        if (needsPrompt) refreshPairingsForRound(group, targetRound);
        else roundObj.needsRegeneration = false;
      }
      closePopover();
      renderScreen();
      window.scrollTo({ top: 0 });
      if (message) showToast(message);
    };
    if (needsPrompt) {
      openPrompt({
        kicker: "Paarungen",
        title: "Paarungen neu generieren",
        message: `Durch die Änderung an Runde ${targetRound} ist die Auslosung nicht mehr aktuell. Willst du die Paarungen für Runde ${targetRound} neu generieren?`,
        confirmLabel: "Paarungen neu generieren",
        onConfirm: apply,
      });
    } else {
      apply();
    }
  }

  function confirmActionPopover() {
    const state = variantState.actionPopover;
    if (!state || !state.selected) return;
    const group = getOpenGroup();
    if (state.type === "board-color") {
      if (!["random", "top-white", "top-black"].includes(state.selected)) return;
      applyBoardOneColorPreference(group, state.selected);
      const summary = boardOneColorSummary(group);
      closePopover();
      renderScreen();
      window.scrollTo({ top: 0 });
      showToast(`${group.name}: Farbe an Brett 1 – ${summary}.`);
      return;
    }
    const target = state.round;
    const selectedName = state.selected;
    const selectedPlayer = group.players.find((player) => player.name === selectedName);
    if (state.type === "correct") return;
    if (state.type === "add-player" || state.type === "late-entry") {
      if (state.type === "late-entry" && !target) return;
      const candidateIndex = group.candidates.findIndex((player) => player.name === selectedName);
      if (candidateIndex < 0) return;
      const [candidate] = group.candidates.splice(candidateIndex, 1);
      const entryRound = state.type === "add-player" ? 1 : target;
      const mutation = () => {
        group.players.push({ ...candidate, entryRound });
        if (entryRound > 1) {
          group.roundInfo.forEach((roundObj) => {
            if (
              roundObj.number >= entryRound &&
              roundObj.status === "active" &&
              !roundObj.pairingsPublished
            ) {
              roundObj.needsRegeneration = true;
            }
          });
        }
      };
      const message =
        state.type === "add-player"
          ? `${group.name}: Spieler hinzugefügt – ${selectedName}.`
          : `${group.name}: Late Entry für Runde ${entryRound} registriert – ${selectedName}.`;
      commitPairingMutation(entryRound, mutation, message, true);
      return;
    }
    if (!target || !selectedPlayer) return;
    if (state.type === "bye") {
      const mutation = () => {
        group.adjustments.byes = (group.adjustments.byes ?? []).filter(
          (entry) => !(entry.name === selectedName && entry.round === target),
        );
        group.adjustments.byes.push({ name: selectedName, round: target, points: 0.5 });
      };
      commitPairingMutation(
        target,
        mutation,
        `${group.name}: Bye registriert – ${selectedName} (Runde ${target}, ½ Punkt).`,
      );
      return;
    }
    if (state.type === "withdraw") {
      const mutation = () => {
        const entries = group.adjustments.withdrawn ?? [];
        const index = entries.findIndex((entry) => entry.name === selectedName);
        if (index >= 0) {
          entries[index] = { name: selectedName, fromRound: target };
        } else {
          entries.push({ name: selectedName, fromRound: target });
        }
        group.adjustments.withdrawn = entries;
      };
      commitPairingMutation(
        target,
        mutation,
        `${group.name}: Rückzug registriert – ${selectedName} ab Runde ${target}.`,
      );
    }
  }

  function startCorrection(roundNumber) {
    const group = getOpenGroup();
    const roundObj = group.roundInfo[roundNumber - 1];
    if (!roundObj) return;
    const returnTo =
      variantState.correction?.returnTo ?? {
        screen: currentScreen,
        activeRound: group.activeRound,
        activeRoundView: group.activeRoundView,
        cockpitTab,
      };
    variantState.correction = { roundNumber, returnTo };
    group.activeRound = roundNumber;
    group.activeRoundView = "entry";
    roundObj.pairingsPublished = true;
    roundObj.manualEditing = false;
    currentScreen = "round-entry";
    closePopover();
    renderScreen();
    window.scrollTo({ top: 0 });
  }

  function applyCompletedCorrection(group) {
    const correction = variantState.correction;
    if (!correction) return;
    const returnTo = correction.returnTo;
    variantState.correction = null;
    group.activeRound = returnTo?.activeRound ?? null;
    group.activeRoundView = returnTo?.activeRoundView ?? null;
    cockpitTab = returnTo?.cockpitTab ?? "overview";
    if (returnTo?.screen) {
      currentScreen = returnTo.screen;
    } else {
      currentScreen = isB ? "round-entry" : "cockpit";
    }
    closePopover();
    renderScreen();
    window.scrollTo({ top: 0 });
    showToast(
      `Datenkorrektur Runde ${correction.roundNumber} gespeichert. ${correctionEffectMessage(group, correction.roundNumber)}`,
    );
  }

  function handleFinishRound() {
    const group = getOpenGroup();
    const roundNumber = group.activeRound;
    if (!roundNumber) return;
    const roundObj = group.roundInfo[roundNumber - 1];
    if (!roundObj) return;
    const inCorrection =
      variantState.correction &&
      variantState.correction.roundNumber === roundNumber;
    if (inCorrection && roundObj.status === "completed") {
      applyCompletedCorrection(group);
      return;
    }
    roundObj.status = "completed";
    group.activeRound = null;
    group.activeRoundView = null;
    variantState.correction = null;
    if (isB) {
      if (roundNumber === 1) {
        startRoundForGroup("open", 2);
        window.scrollTo({ top: 0 });
        showToast("Runde 1 veröffentlicht. Paarungen für Runde 2 sind bereit.");
      } else {
        currentScreen = "report";
        renderScreen();
        window.scrollTo({ top: 0 });
      }
    } else if (isC) {
      currentScreen = "cockpit";
      cockpitTab = "overview";
      renderScreen();
      window.scrollTo({ top: 0 });
      showToast(
        roundNumber === 2
          ? "Runde 2 veröffentlicht. Du kannst jetzt den Report absenden."
          : "Runde 1 veröffentlicht. Die zweite Runde kann gestartet werden.",
      );
    }
  }

  function submitReport() {
    currentScreen = "success";
    renderScreen();
    window.scrollTo({ top: 0 });
  }

  // ---------- Main render wrapper ----------
  window.renderScreen = function renderScreenVariant() {
    protoState.entryMode = "inline";
    originalRenderScreen();
    const group = getOpenGroup();
    const reportScreen = $("#pv-report-screen");
    const successScreen = $("#pv-success-screen");
    if (reportScreen) reportScreen.hidden = currentScreen !== "report";
    if (successScreen) successScreen.hidden = currentScreen !== "success";
    document.body.classList.toggle("pv-success-mode", currentScreen === "success");
    const offline = $("#header-offline");
    if (offline) offline.hidden = true;
    $$(".notice-banner").forEach((banner) => {
      banner.hidden = true;
    });
    const finishTournament = $("#finish-tournament-button");
    if (finishTournament) finishTournament.hidden = true;
    if (isC) {
      const offlineCard = $(".settings-offline-card");
      if (offlineCard) offlineCard.hidden = true;
    }
    renderOverviewCheckin();
    if (isC) decorateCDashboard(group);
    if (isB) syncBSidebarState(group);
    syncFlowModeButtons();
    document.title =
      variant === "b"
        ? "swissly PLAY – Variante B"
        : "swissly PLAY – Variante C";
  };

  // ---------- Wire custom DOM events ----------
  const sidebar = $("#pv-sidebar");
  if (sidebar) {
    sidebar.addEventListener("click", (event) => {
      const nav = event.target.closest("[data-pv-panel]");
      if (nav) {
        setBAccordionPanel(nav.dataset.pvPanel);
        return;
      }
      if (event.target.closest("#pv-sidebar-collapse")) {
        variantState.bSidebarCollapsed = true;
        renderScreen();
        return;
      }
      if (event.target.closest("#pv-sidebar-expand")) {
        variantState.bSidebarCollapsed = false;
        renderScreen();
        return;
      }
      const modeButton = event.target.closest("[data-pv-sidebar-mode]");
      if (modeButton) {
        variantState.bSidebarMode = modeButton.dataset.pvSidebarMode;
        if (variantState.bSidebarMode === "fixed") variantState.bSidebarCollapsed = false;
        renderScreen();
        return;
      }
      const action = event.target.closest("[data-pv-action]");
      if (action && !action.disabled) {
        if (document.body.classList.contains("pv-drawer-open")) {
          document.body.classList.remove("pv-drawer-open");
          if (sidebarBackdrop) sidebarBackdrop.hidden = true;
        }
        openActionPopover(action.dataset.pvAction);
      }
    });
  }

  const sidebarBackdrop = $("#pv-sidebar-backdrop");
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => {
      document.body.classList.remove("pv-drawer-open");
      sidebarBackdrop.hidden = true;
    });
  }

  const menuButton = $(".menu-button");
  if (menuButton) {
    menuButton.addEventListener("click", () => {
      if (!isB || !document.body.classList.contains("pv-has-sidebar")) return;
      const open = !document.body.classList.contains("pv-drawer-open");
      document.body.classList.toggle("pv-drawer-open", open);
      if (sidebarBackdrop) sidebarBackdrop.hidden = !open;
    });
  }

  const popover = $("#pv-popover");
  if (popover) {
    popover.addEventListener("click", (event) => {
      if (event.target.closest("#pv-popover-close") || event.target.closest("[data-pv-popover-cancel]")) {
        closePopover();
        return;
      }
      const roundChoice = event.target.closest("[data-pv-round-choice]");
      if (roundChoice) {
        if (variantState.prompt || !variantState.actionPopover || roundChoice.disabled) return;
        const state = variantState.actionPopover;
        if (state.type === "correct") return;
        state.round = Number(roundChoice.dataset.pvRoundChoice);
        const group = getOpenGroup();
        // Reset the player selection when it is not available for the chosen round.
        const eligibleNames =
          state.type === "bye" || state.type === "withdraw"
            ? eligiblePlayersForAction(group, state.type, state.round).map((p) => p.name)
            : group.candidates.map((p) => p.name);
        if (!eligibleNames.includes(state.selected)) state.selected = null;
        renderActionPopover();
        return;
      }
      const choice = event.target.closest("[data-pv-choice]");
      if (choice) {
        if (variantState.prompt) return;
        if (variantState.actionPopover?.type === "correct") {
          startCorrection(Number(choice.dataset.pvChoice));
          return;
        }
        if (variantState.actionPopover) {
          variantState.actionPopover.selected = choice.dataset.pvChoice;
          renderActionPopover();
        }
        return;
      }
      const confirm = event.target.closest("[data-pv-popover-confirm]");
      if (confirm) {
        if (variantState.prompt) {
          const action = variantState.prompt.onConfirm;
          variantState.prompt = null;
          if (action) action();
        } else if (variantState.actionPopover) {
          confirmActionPopover();
        }
      }
    });
  }
  const popoverBackdrop = $("#pv-popover-backdrop");
  if (popoverBackdrop) {
    popoverBackdrop.addEventListener("click", closePopover);
  }

  // Finish round (replace the base listener with variant behavior).
  const finishRoundButton = $("#finish-round-button");
  if (finishRoundButton) {
    const clone = finishRoundButton.cloneNode(true);
    finishRoundButton.replaceWith(clone);
    clone.addEventListener("click", handleFinishRound);
  }

  // Confirm before publishing pairings, and support the direct-publish prototype mode.
  const publishPairingsButton = $("#publish-pairings-button");
  if (publishPairingsButton) {
    const clone = publishPairingsButton.cloneNode(true);
    publishPairingsButton.replaceWith(clone);
    clone.addEventListener("click", () => {
      const group = getOpenGroup();
      const roundNumber = group.activeRound;
      const roundObj = roundNumber ? group.roundInfo[roundNumber - 1] : null;
      if (!roundObj) return;
      openPrompt({
        kicker: `Runde ${roundNumber} · Paarungen`,
        title: "Bist du dir sicher?",
        message: `Du möchtest die Paarungen für Runde ${roundNumber} veröffentlichen. Danach kannst du Ergebnisse eintragen; Paarungen lassen sich nur noch im Ausnahmefall korrigieren.`,
        confirmLabel: "Paarungen veröffentlichen",
        modal: true,
        onConfirm: () => {
          roundObj.pairingsPublished = true;
          roundObj.manualEditing = false;
          group.activeRoundView = "entry";
          closePopover();
          renderScreen();
          showToast(
            `${group.name}: Paarungen Runde ${roundNumber} veröffentlicht. Du kannst jetzt Ergebnisse eintragen.`,
          );
        },
      });
    });
  }

  const reviewResultsButton = $("#review-results-button");
  if (reviewResultsButton) {
    const clone = reviewResultsButton.cloneNode(true);
    reviewResultsButton.replaceWith(clone);
    clone.addEventListener("click", () => {
      const group = getOpenGroup();
      const roundNumber = group.activeRound;
      const roundObj = roundNumber ? group.roundInfo[roundNumber - 1] : null;
      const pairings = roundObj?.pairings ?? [];
      if (!pairings.length || pairings.some((pairing) => !pairing.result)) return;
      if (variantState.skipReview && !variantState.correction) {
        handleFinishRound();
        return;
      }
      group.activeRoundView = "review";
      currentScreen = "round-review";
      renderScreen();
    });
  }

  const reportSubmit = $("#pv-report-submit");
  if (reportSubmit) reportSubmit.addEventListener("click", submitReport);
  const successBack = $("#pv-success-back");
  if (successBack) {
    successBack.addEventListener("click", () => {
      resetToSwisslyOverview();
      renderScreen();
      window.scrollTo({ top: 0 });
    });
  }

  // C dashboard report button and menu outside click.
  document.addEventListener(
    "click",
    (event) => {
      if (isC) {
        const reportButton = event.target.closest(".group-start-button");
        if (reportButton && reportButton.dataset.action === "report") {
          event.preventDefault();
          event.stopImmediatePropagation();
          currentScreen = "report";
          renderScreen();
          window.scrollTo({ top: 0 });
          return;
        }
      }
      if (!event.target.closest("#pv-c-actions-menu") && !event.target.closest("#pv-c-actions-trigger")) {
        closeCActionMenu();
      }
    },
    true,
  );

  document.addEventListener("click", (event) => {
    const cardStandingsToggle = event.target.closest("[data-pv-card-standings-toggle]");
    if (isC && cardStandingsToggle) {
      const card = cardStandingsToggle.closest(".group-phase-card");
      variantState.cCardStandingsExpanded = !variantState.cCardStandingsExpanded;
      if (card) syncCCardStandingsExpanded(card);
      return;
    }
    const flowButton = event.target.closest("[data-pv-flow-mode]");
    if (flowButton) {
      setFlowMode(flowButton.dataset.pvFlowMode);
      return;
    }
    const printTrigger = event.target.closest(".pv-print-trigger");
    if (printTrigger) {
      const wrap = printTrigger.closest(".pv-print-dropdown");
      const menu = wrap?.querySelector(".pv-print-menu");
      if (!menu) return;
      const willOpen = menu.hidden;
      closeAllPrintMenus();
      menu.hidden = !willOpen;
      printTrigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      event.stopPropagation();
      return;
    }
    const printItem = event.target.closest("[data-pv-print]");
    if (printItem) {
      if (printItem.disabled) return;
      handlePrintItem(
        printItem.dataset.pvPrint,
        Number(printItem.dataset.pvRound || 0) || null,
      );
      closeAllPrintMenus();
      return;
    }
    if (!event.target.closest(".pv-print-dropdown")) {
      closeAllPrintMenus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closePopover();
    closeCActionMenu();
    closeAllPrintMenus();
    if (typeof window.closeBrandSwitchMenu === "function") {
      window.closeBrandSwitchMenu();
    }
    if (document.body.classList.contains("pv-drawer-open")) {
      document.body.classList.remove("pv-drawer-open");
      if (sidebarBackdrop) sidebarBackdrop.hidden = true;
    }
  });

  // Re-register input for changed base overview card footnote etc.
  document.addEventListener("click", () => {
    if ($("#player-dialog.open")) fixPlayerDialogByes();
  });

  // ---------- Boot ----------
  setupStaticInfo();
  setupStandingsColumns();
  setupPlayerDialogMerged();
  setupFlowToggle();
  setupBrandCaseSwitch();
  setupCActionsMenu();
  setupCStandingsPrintControl();
  setupPairingViewFeature();
  resetToSwisslyOverview();
  renderScreen();
})();
