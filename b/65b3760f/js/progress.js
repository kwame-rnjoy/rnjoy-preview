/* RNJoy Prep: Progress screen. */
"use strict";

/* ================= PROGRESS ================= */
function Progress(props){
  var d = props.data;
  var known = cardsKnown(d);
  var answered = 0, correct = 0;
  Object.keys(d.topicStats).forEach(function(k){ answered += d.topicStats[k].a; correct += d.topicStats[k].c; });
  var streak = currentStreak(d);

  return e(React.Fragment, null,
    e(BackBtn, {onClick:function(){ props.go('me'); }, label:'Me'}),
    e(Heading, {eyebrow:'Me · Progress', title:'Your study record', sub:'Saved in this browser only.'}),
    e(CourseFilter, {course:props.course, setCourse:props.setCourse}),
    e('div', {className:'stats num'},
      e('div', {className:'stat'}, e('b', null, String(known.known)), e('span', null, 'of ' + known.total + ' cards known')),
      e('div', {className:'stat'}, e('b', null, String(answered)), e('span', null, 'questions answered')),
      e('div', {className:'stat'}, e('b', null, answered ? pct(correct, answered) + '%' : '–'), e('span', null, 'overall accuracy')),
      e('div', {className:'stat'}, e('b', null, String(streak)), e('span', null, 'day streak'))),
    e(WeakSpots, {data:d, openDive:props.openDive, openDives:props.openDives, startQuiz:props.startQuiz}),
    e(StrategyStats, {data:d, openGuide:props.openGuide}),
    e(DosePracticeStats, {data:d, openDose:props.openDose}),
    e(LessonStats, {data:d, course:props.course, openLesson:props.openLesson, openLessons:props.openLessons}),
    e(ReviewStats, {data:d, topics:props.course && COURSE[props.course] ? COURSE[props.course].topics : null, openPiles:props.openPiles}),
    e(BadgeGrid, {data:d}),
    e(ReadinessHistory, {data:d, openCheck:props.openCheck}),
    e(TeasProgress, {data:d, openTeas:props.openTeas}),
    e('div', {className:'stack'},
      e('h2', null, 'Cards you know'),
      e('div', {className:'panel'}, deckGroups(props.course).map(function(g){
        return e(React.Fragment, {key:g.course.id},
          props.course ? null : e('span', {className:'eyebrow toprow-head'}, g.course.name),
          g.decks.map(function(dk){
            var cs = CARDS.filter(function(c){ return c.deck === dk.id; });
            var dm = cs.filter(function(c){ return d.mastered[c.id]; }).length;
            return e('div', {key:dk.id, className:'toprow'},
              e('span', null, dk.name), e('span', {className:'small muted num'}, dm + '/' + cs.length),
              e(Bar, {value:pct(dm, cs.length), tone:dm === cs.length ? 'good' : ''}));
          }));
      }))),
    e(HubCard, {icon:'▮', title:'Quiz scores by course and sub-topic', sub:(d.history.length ? d.history.length + ' recent quizzes. ' : '') + 'See them on the Results page in Practice.', onClick:function(){ props.go('scores'); }}),
    e('button', {className:'link-btn', style:{alignSelf:'flex-start'}, onClick:function(){ props.go('resetdata'); }}, 'Reset progress (Me › Settings › Your data) ›'));
}
