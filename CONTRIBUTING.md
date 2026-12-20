# Contributing

Can someone who has never played chess finish the opening? Reproducible reports about that experience are especially useful.

- For a small fix, send a focused pull request. Discuss new features in an issue before spending time on them.
- Include the smallest reproduction, the expected outcome and your browser and input method. Keep screenshots free of sensitive information.
- Edit the files under `src/`. Run `node --test`, then `node build.js` and open `index.html`. Include a regression test for changed behavior when feasible.
- For UI changes, try a wrong move, hints, the full line and replay. Try keyboard and touch where available. Say which checks you skipped.
- Explain any new dependency, network call or change to the build. The current demo fits in one offline file.

The maintainer decides scope and releases. A request for changes should name a user-visible problem and give a way to verify the fix. If you disagree, show an example or propose a smaller change. Discuss the work respectfully. Harassment and disclosure of private information are unwelcome.
