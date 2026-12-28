<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Authentication setup

Authentication uses database-backed sessions and one-time coworker invitations. Configure these values in the server environment before inviting the first coworker:

```env
APP_URL=http://localhost:3007/kundenportal
INITIAL_COWORKER_SETUP_TOKEN=<long-random-one-time-secret>
EMAIL_HOST=<smtp-host>
EMAIL_PORT=587
EMAIL_USER=<smtp-user>
EMAIL_PW=<smtp-password>
MAIL_FROM=<sender-address>
```

The coworker-only `/mitarbeiter/einladen` page cannot be used until a coworker account exists. Bootstrap the first account by sending `POST /api/auth/bootstrap-coworker` with the initial setup token in the `x-initial-coworker-token` header and the coworker's name, email, street, zip, city, and country in the JSON body. In production under `/kundenportal`, the external endpoint is `/kundenportal/api/auth/bootstrap-coworker`. Once the first coworker has accepted the email invitation, remove `INITIAL_COWORKER_SETUP_TOKEN`. Active coworkers can then invite coworkers through `POST /api/auth/coworker-invitations`.

Invitation links expire after 24 hours and are single-use. Sessions are stored in the database for seven days. Automatic Sequelize synchronization is restricted to `NODE_ENV=development`; use migrations for production schema changes.

`APP_URL` is the external portal URL, including `/kundenportal` (for example, `https://example.com/kundenportal`). Existing invitation links using the old English route will no longer work; resend them after deployment.

## Authorization

Administrative resource endpoints require an authenticated coworker. A client can read only their own profile, missions, client documents, and service reports; notes and administrative changes are coworker-only. File downloads verify ownership through the client document or the report's mission, rather than trusting a client-supplied ID. Login, invitation acceptance, initial coworker setup, and logout remain available without a session.

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

### PM2

Install PM2 on the deployment host and, from the repository root, build and start the application:

```bash
npm run build
npm run startOrRestart:pm2
```

The PM2 configuration runs one production server from `dist/server`, serving the built client from `dist/client`. Configure the production database, authentication, and other required settings in `server/.env` before building; the build copies it to `dist/server/.env`. Environment variables supplied to PM2 take precedence over the file. The server uses port `3000` unless `PORT` is set.

After changes, rebuild and run `npm run startOrRestart:pm2` again. Use `pm2 logs wz-crm` to inspect logs and `pm2 status` to check the process. The start script saves the process list; configure PM2 startup separately if it should launch after a reboot.

The Vite application is built for `/kundenportal/`. The NestJS server expects that prefix to be stripped, so its API remains at `/api` internally. For example, add these locations to the existing Nginx server configuration, adjusting the upstream port as needed:

```nginx
location = /kundenportal {
    return 308 /kundenportal/$is_args$args;
}

location = /kundenportal/public/logo-trans.png {
    proxy_pass http://127.0.0.1:3000/logo-trans.png;
}

location ^~ /kundenportal/ {
    proxy_pass http://127.0.0.1:3000/;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
```

The trailing slash on `proxy_pass` removes `/kundenportal/`; Nginx preserves query strings, and invitation tokens stay in the browser's URL fragment. The exact logo location preserves the public URL used by invitation emails, while Vite serves that asset internally as `/logo-trans.png`. Keep the existing site's other locations unchanged. The Vite development server proxies `/kundenportal/api` to the backend's `/api`.

The existing `wz_session` cookie is scoped to `/`, so browsers also send it to other paths on the same host. Review cookie naming and scope before sharing the domain with another application that uses the same cookie name.

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
