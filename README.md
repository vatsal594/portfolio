# Vatsal Savani

A mobile-first portfolio about domain and hosting partnerships. The illustrated desk links to the work, biography and contact sections. The Margin IQ example lets a visitor set a price, see the margin and check the quote a partner receives.

![Vatsal Savani’s studio](site/images/share.jpg)

## Run locally

Run `npm start` and open http://127.0.0.1:4173/. The script uses Python 3. You can also serve `site/` directly. The website uses plain HTML, CSS and JavaScript with local fonts and images.

- [Project tracker](PLAN.md)
- [Browser tests, assets and static hosting](BUILD.md)
- [Margin IQ](https://github.com/vatsal594/Margin-IQ)
- [LinkedIn](https://www.linkedin.com/in/vatsalsavanicodes/)

## Versions and rollback

The [studio-v1 tag](https://github.com/vatsal594/portfolio/tree/studio-v1) preserves the original version. Review the [commit history](https://github.com/vatsal594/portfolio/commits/main) for individual changes.

To inspect the old version without modifying the current checkout, use `git worktree add --detach ../studio-v1 studio-v1`. To undo one change, use `git revert <commit>` on a clean branch, run the checks, then push the new commit. This preserves subsequent history.
