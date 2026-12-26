{% assign activity = site.data.activity %}
<details id="-activity" class="activity block">
  <summary>
    <h2>Activity</h2>
    <span><span id="activityPeriod">{{ activity.period.start | date: "%b" }} – {{ activity.period.end | date: "%b %Y" }}</span><svg class="icon chev" aria-hidden="true" viewBox="0 0 24 24"><path d="m5.5 9 6.5 6.5L18.5 9"/></svg></span>
  </summary>
  <div class="activity-grid" id="activityGrid" data-source="{{ '/assets/data/activity.json' | relative_url }}">
    <section class="activity-card activity-card--github" aria-labelledby="githubHeading">
      <h3 id="githubHeading"><span id="githubActivityMetric">{{ activity.github.total_contributions }}</span> <span id="githubActivityTitle">GitHub contributions</span></h3>
      <small id="githubPeriod">{{ activity.github.period.start | date: "%b %-d" }} – {{ activity.github.period.end | date: "%b %-d, %Y" }}</small>
      <div class="activity-heatmap" id="githubHeatmap" aria-label="GitHub contribution heatmap"></div>
      <div class="activity-key">
        <span id="githubHeatmapDetail"></span>
        <span class="activity-legend" translate="no"><span>Less</span> <span class="activity-scale" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> <span>More</span></span>
      </div>
    </section>
    <section class="activity-card activity-card--tokens" aria-labelledby="tokenHeading">
      <h3 id="tokenHeading"><span id="tokenActivityMetric" data-exact-tokens="{{ activity.ai.period_tokens }}">{{ activity.ai.period_tokens }}</span> <span id="tokenActivityTitle">tokens</span> · <span id="tokenRequestCount">{{ activity.ai.period_requests }} requests</span></h3>
      <small id="tokenPeriod">{{ activity.ai.period.start | date: "%b %-d" }} – {{ activity.ai.period.end | date: "%b %-d, %Y" }}</small>
      <div class="activity-heatmap" id="tokenHeatmap" aria-label="AI token usage heatmap"></div>
      <div class="activity-key">
        <span id="tokenHeatmapDetail"></span>
        <span class="activity-legend" translate="no"><span>Less</span> <span class="activity-scale" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> <span>More</span></span>
      </div>
    </section>
  </div>
  <p class="activity-updated" id="activityUpdated" aria-live="polite" hidden></p>
  <script type="application/json" id="activityFallbackData">{{ activity | jsonify }}</script>
</details>
