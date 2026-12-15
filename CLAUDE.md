# Vision Tools — notes for future sessions

Personal-use eye-care app (Arabic RTL, Egyptian dialect), like "Vision Tools by OcuHub".
Owner: an Egyptian ophthalmologist. Reply to him in Egyptian Arabic, short (mobile).

## Owner's standing rules
- Propose first, build only after he approves ("عرفني قبل ما تنفذ أي حاجة").
- Before deleting an old reference version, ask him (in the app: «امسح القديمة / احتفظ بالاتنين» + second confirmation).
- No copying copyrighted text or patient images. Lessons/cases are paraphrased, cited, cases marked «حالة معاد صياغتها للتعليم».
- Never publish book text or OCR text in this public repo. Reference PDFs stay on his device only.
- Save tokens: small targeted edits, patch only what changed.
- When sources disagree (e.g. Wills vs an AAO PPP), show both views, each with its source and page (use DIFF() box in learn-cor.js).
- For each Wills chapter, also use the free AAO PPPs for that topic (download via Composio workbench; aao.org is blocked from the shell).

## Where it lives
- GitHub: osamasaad050505-wq/vision-tools (public). Files at repo root. Pages: https://osamasaad050505-wq.github.io/vision-tools/
- APK: built by .github/workflows/android.yml on every push → release tag `android-latest`, file vision-tools.apk.
- Claude artifact slug 1d5797a7-b79e-4380-a137-88deb8cd3d4a (multi-file, same files).

## Structure (classic scripts, shared globals, load order matters)
index.html loads: js/core.js, charts.js, camera.js, calc.js, ext.js, ref.js, plus.js (overrides/extends tools: swipe, kids, color keypad, g9 video, Auto VA voice), guide.js (GD why/how per tool id, hlpTool, toolTip), tools2.js (v2.4: kst calc, ambTool, piolTool, PH.cd, schoberTool override; adds GD entries), opts.js (v2.8: vstTool settings UI, devHold wake/brightness, runAct + extra ACTS, chart mode, more EDU topics), pt.js (v2.11: patient files ptTool + ls pts/ptCur/clinic, log entries carry p, makePDF via js/vendor html2canvas+jspdf, saveBlob via Capacitor Filesystem+Share, ui accent/zoom, eduExtras), learn.js, learn-peds.js, learn-optics.js, learn-glc.js, learn-cor.js, main.js (last).
- core.js: helpers ($, esc, ls = localStorage wrapper with `vt_` prefix, toast, beep, later, fbtn), APP_VER + NOTES (what's new).
- main.js: registry `T` = [id, group, nameEN, descAR, fn, icon]; groups G (fav, charts, tests, cam, clin, learn, calc, set); route() by location.hash.
- ext.js: EN translations (EN, DESC_EN) and specialty home lists (SPT).
- ref.js: SRC (sources), clinical tools from references (stq, ect, prx, scz, scr, ibs), KB search (kb), norm/toks/STOP, tbl().
- learn.js: library (IndexedDB vt_lib + pdf.js 4.10.38 from jsdelivr), lesson UI (lrn), quiz engine, flashcards (Leitner, ls 'fcbox'), matching, cases, exam (exm), openRef(key,page).
- learn-peds.js / learn-optics.js: course data. Last line of learn-optics.js: `const COURSES=[PEDS,OPTICS];` (later courses do COURSES.push(X) in their own file, loaded after learn-optics.js).
Done (v2.0): Peds, Optics, Glaucoma (+POAG/PACD PPPs), Cornea (+BK/DE/Ectasia), Retina ch11 (+AMD/DR/RVO/MH PPPs), Neuro ch10 (no free PPP), Trauma ch3, Conjunctiva ch5 (+Conjunctivitis/Blepharitis PPPs), Eyelid ch6 + Orbit ch7 (learn-lid.js), Uveitis ch12, General ch13 (+Cataract PPP). Failed PPP downloads: Corneal Edema (403), POAG Suspect, PVD/Breaks, ERM/VMT. Not yet covered: Wills ch1-2, ch14 (optional).
- New tool ids need a GD entry in guide.js. Voice uses Capacitor plugins @capacitor-community/speech-recognition + text-to-speech (package.json), web fallback = Web Speech API.
- sw.js: cache name vt-vN — bump on every release and list new js files.

## Adding a lesson
Lesson object in a course's `lessons`:
{id, t (title), k (search keywords), src:[ref...], tool (optional T id), body (HTML), keys (optional table rows),
 mcq:[{q,o:[...],a:index,why,src}], fc:[[front,back,src?]], tf:[[statement,bool,why,src?]],
 num:[{q,a,tol,unit,src}], match:{title,pairs:[[l,r]...],src}, cases:[{t,stem,steps:[{q,o,a,why}],src:[...]}]}
Ref helpers (learn-peds.js): W(section,page)=Wills, PP=Peds PPP, AM=Amblyopia PPP, EX=Eso/Exo PPP, NA=Al-Nashar.
Pages are 1-based PDF pages of the owner's files (Wills 9th: ch1 p40, ch2 50, ch3 65, ch4 161, ch5 298, ch6 369, ch7 412, ch8 472, ch9 532, ch10 614, ch11 719, ch12 872, ch13 975, ch14 1020, appendices 1051).

## Release checklist
1. Edit, `node --check` every js file, run a Playwright smoke test (open every T id; walk all lesson tabs).
2. Bump APP_VER/NOTES in core.js and the sw.js cache.
3. Publish artifact (list_files first, then publish_files with base_version).
4. GitHub: push directly from the shell. If the repo isn't attached, call add_repo (owner osamasaad050505-wq, repo vision-tools, access push),
   clone with `git clone --depth 1` into a separate folder (e.g. /home/claude/vt-git), copy changed files, commit, then
   `git -c push.negotiate=true push origin HEAD`. Check builds with `gh run list -R osamasaad050505-wq/vision-tools`.
   Do NOT use the old Composio/xz+base64 method (it wastes tokens).
5. Check Actions: "Android APK" and "pages build and deployment" succeed.
- Element ids inside tools must not clash with global ids in index.html (top,lng,eye,home,cal,q,groups,verl,tv,bar,back,tt,rb,fav,sv,body,sheet,shv,shn,shx,toast,upd,updt,updx,print) because $() is document-wide.
- Home has two views (ls 'view': type|sub). SUB in ext.js maps subspecialties → tool ids; KIND maps group → t (test) / d (decision) / l / s. Add every new tool id to at least one SUB list.
- Test settings live in VS (core.js, ls 'vset', defaults VSD). Read VS in tools instead of hard-coding. Keys go through runAct() (opts.js).
