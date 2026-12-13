(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  953744,
  (e) => {
    "use strict";
    (e.i(156073),
      [
        ...[
          { label: "Features", sectionId: "features" },
          { label: "FAQ", sectionId: "faq" },
          { label: "Templates", sectionId: "templates" },
        ].map((e) => ({ label: e.label, sectionId: e.sectionId })),
        ...[
          { label: "Pricing", href: "/pricing" },
          { label: "Docs", href: "/docs" },
        ].map((e) => ({ label: e.label, href: e.href })),
      ],
      e.s([
        "ANNOUNCEMENT_BAR",
        0,
        {
          prefix: "Ending soon:",
          dealPrefix: (e) => e.replace(/ deal$/, "").toUpperCase(),
          endsIn: (e) => `\xb7 ends in ${e}`,
          href: "/pricing",
        },
        "NAV_DROPDOWN_ITEMS",
        0,
        {
          compare: [
            {
              label: "Webild vs Lovable",
              href: "/webild-vs-lovable",
              description: "See how Webild compares to Lovable",
              image:
                "https://storage.googleapis.com/webild/default/platform/brand/competitors/lovable.svg",
            },
            {
              label: "Webild vs Base44",
              href: "/webild-vs-base44",
              description: "See how Webild compares to Base44",
              image:
                "https://storage.googleapis.com/webild/default/platform/brand/competitors/base44.svg",
            },
            {
              label: "Webild vs Wix",
              href: "/webild-vs-wix",
              description: "See how Webild compares to Wix",
              image:
                "https://storage.googleapis.com/webild/default/platform/brand/competitors/wix.svg",
            },
          ],
          product: [
            {
              label: "Templates",
              sectionId: "templates",
              description: "Browse our template library",
              icon: "LayoutTemplate",
            },
            {
              label: "Core Features",
              sectionId: "showcase",
              description: "Explore what Webild can do",
              icon: "Sparkles",
            },
            {
              label: "Domains",
              sectionId: "domains",
              description: "Get your custom domain",
              icon: "Globe",
            },
          ],
          resources: [
            {
              label: "FAQ",
              href: "/faq",
              description: "Frequently asked questions",
              icon: "ListOrdered",
            },
            {
              label: "Help Center",
              description: "Get help and support",
              icon: "HelpCircle",
              modal: "help",
            },
          ],
        },
        "NAV_MENU_ITEMS",
        0,
        [
          { label: "Product", key: "product", hasDropdown: !0 },
          { label: "Resources", key: "resources", hasDropdown: !0 },
          { label: "Pricing", href: "/pricing", hasDropdown: !1 },
        ],
      ]));
  },
  48962,
  (e) => {
    "use strict";
    e.s([
      "LAYOUT_STRINGS",
      0,
      {
        navigation: {
          buttons: {
            logIn: "Log in",
            signUp: "Sign up",
            getStarted: "Get started",
          },
          mobile: {
            ariaLabel: "Mobile navigation",
            openMenu: "Open menu",
            closeMenu: "Close menu",
          },
          dropdown: { howItWorks: "How it works", watchVideo: "Watch video" },
        },
        launchOffer: {
          prefix: "Enjoy",
          discount: "20% off",
          suffix: "for the next:",
          claimDiscount: "Claim your 20% launch discount",
        },
        profileDropdown: { reportBug: "Report a bug" },
        credits: {
          title: "Credits",
          left: "left",
          freePlanMessage:
            "You're on the free plan. Unlock additional features and credits by upgrading your plan.",
          monthlyResetMessage: "Monthly credits reset every month",
          upgrade: "Upgrade",
        },
        sidebar: {
          newWebsite: "New Website",
          recentWebsites: "Recent websites",
          help: "Help",
          account: "Account",
          community: "Community",
        },
        projectNav: {
          preview: "Preview",
          dashboard: "Dashboard",
          toggleChat: "Show or hide chat",
          toggleSidebar: "Show or hide menu",
          referral: "Invite friends",
        },
      },
      "PAYMENT_ISSUE_STRINGS",
      0,
      {
        final: (e) =>
          e
            ? `Final notice: your payment failed. Pay by ${e} or your plan moves to Free.`
            : "Final notice: your payment failed. Pay now or your plan moves to Free.",
        retrying: (e) =>
          e
            ? `Your last payment failed. Pay by ${e} to keep your plan.`
            : "Your last payment failed. Pay now to keep your plan.",
        short: (e) =>
          e ? `Payment failed. Pay by ${e}` : "Payment failed. Pay now",
        button: "Update payment",
      },
    ]);
  },
  357197,
  830918,
  (e) => {
    "use strict";
    var a = e.i(500932),
      r = e.i(271645),
      t = e.i(84958),
      i = e.i(207371),
      n = e.i(241805),
      o = e.i(62889),
      s = e.i(953744),
      d = e.i(75980),
      l = e.i(662788),
      u = e.i(48962);
    let c = {
        es: "es",
        fr: "fr",
        it: "it",
        "pt-BR": "pt-BR",
        "pt-PT": "pt-BR",
        de: "de",
      },
      p = { month: "short", day: "numeric" },
      m = { month: "short", day: "numeric", year: "numeric" },
      f = { month: "long", day: "numeric", year: "numeric" },
      g = new Set([1, 8, 11]),
      b = (e, a, r) => {
        let t = new Intl.DateTimeFormat(c[e], r).format(a),
          i = a.getDate();
        switch (e) {
          case "es":
            return `el ${t}`;
          case "fr":
            return `le ${1 === i ? t.replace(/^1(?=\D)/, "1er") : t}`;
          case "it":
            return g.has(i) ? `l'${t}` : `il ${t}`;
          case "pt-BR":
            return `em ${t}`;
          case "pt-PT":
            return `a ${t}`;
          case "de":
            return `am ${t}`;
        }
      },
      A = (e, a) => {
        let r = new Intl.DateTimeFormat(c[e], {
            hour: "numeric",
            minute: "2-digit",
          }).format(a),
          t = a.getHours();
        switch (e) {
          case "es":
            return `${1 === t ? "a la" : "a las"} ${r}`;
          case "fr":
            return `\xe0 ${r}`;
          case "it":
            return g.has(t) ? `all'${r}` : `alle ${r}`;
          case "pt-BR":
          case "pt-PT":
            return `${1 === t ? "à" : "às"} ${r}`;
          case "de":
            return `um ${r}`;
        }
      },
      E = (e) => `${e.replace(/\.$/, "")}.`,
      h = (e, a) =>
        new Intl.NumberFormat(c[e], { useGrouping: "always" }).format(a),
      P = {
        paywall: {
          title: o.PAYWALL_STRINGS.title,
          button: o.PAYWALL_STRINGS.buttonLabel,
          guarantee: o.PAYWALL_STRINGS.guarantee,
          guaranteeFrom: o.PAYWALL_STRINGS.guaranteeFrom,
          benefits: o.PAYWALL_BENEFITS.map((e) => e.text),
          socialProof: n.SOCIAL_PROOF_TEXT,
        },
        header: {
          default: {
            before: t.PRICING_HEADER.HEADING_BEFORE,
            after: t.PRICING_HEADER.HEADING_AFTER,
            beforeMobile: t.PRICING_HEADER.HEADING_BEFORE_MOBILE,
            afterMobile: t.PRICING_HEADER.HEADING_AFTER_MOBILE,
          },
          paid: {
            before: t.PRICING_HEADER.PAID_HEADING_BEFORE,
            after: t.PRICING_HEADER.PAID_HEADING_AFTER,
          },
          paidDescription: t.PRICING_HEADER.PAID_DESCRIPTION,
          paywall: {
            before: t.PRICING_HEADER.PAYWALL_HEADING_BEFORE,
            after: t.PRICING_HEADER.PAYWALL_HEADING_AFTER,
            beforeMobile: t.PRICING_HEADER.PAYWALL_HEADING_BEFORE_MOBILE,
            afterMobile: t.PRICING_HEADER.PAYWALL_HEADING_AFTER_MOBILE,
          },
          outOfCredits: {
            before: t.PRICING_HEADER.OUT_OF_CREDITS_BEFORE,
            after: t.PRICING_HEADER.OUT_OF_CREDITS_AFTER,
          },
          outOfFreeCredits: {
            before: t.PRICING_HEADER.OUT_OF_CREDITS_BEFORE,
            after: t.PRICING_HEADER.OUT_OF_FREE_CREDITS_AFTER,
          },
          freeUsed: {
            before: t.PRICING_HEADER.FREE_USED_BEFORE,
            after: t.PRICING_HEADER.OUT_OF_FREE_CREDITS_AFTER,
          },
          outOfCreditsDescription: t.PRICING_HEADER.OUT_OF_CREDITS_DESCRIPTION,
          freeResetAt: (e) =>
            t.PRICING_HEADER.FREE_RESET_AT(
              e.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
            ),
          freeResetOn: (e) =>
            t.PRICING_HEADER.FREE_RESET_ON(
              e.toLocaleDateString([], { month: "short", day: "numeric" }),
            ),
        },
        modal: {
          closeAria: t.PRICING_MODAL.ariaLabel,
          description: t.PRICING_MODAL.description,
          refundLabel: t.PRICING_MODAL.refundLabel,
          termsLabel: t.PRICING_MODAL.termsLabel,
          privacyLabel: t.PRICING_MODAL.privacyLabel,
          loadingAria: t.PRICING_MODAL.loadingAriaLabel,
          emptyTitle: t.PRICING_MODAL.emptyTitle,
          emptyDescription: t.PRICING_MODAL.emptyDescription,
          carouselAria: t.PRICING_MODAL.carouselAriaLabel,
        },
        selector: {
          monthly: t.PRICING_SELECTOR.MONTHLY,
          yearly: t.PRICING_SELECTOR.ANNUALLY,
          saveMonthly: t.PRICING_SELECTOR.SAVE_MONTHLY,
          saveYearly: t.PRICING_SELECTOR.SAVE_YEARLY,
          savePercent: t.PRICING_SELECTOR.SAVE_PERCENT,
        },
        card: {
          current: t.PRICING_CARD.CURRENT,
          bestValue: t.PRICING_CARD.BEST_VALUE,
          perMonth: t.PRICING_CARD.PER_MONTH,
          perMonthShort: "/mo",
          billedYearly: t.PRICING_CARD.BILLED_YEARLY,
          loading: t.PRICING_CARD.LOADING,
          currentPlan: t.PRICING_CARD.CURRENT_PLAN,
          reactivate: t.PRICING_CARD.REACTIVATE,
          scheduled: (e) =>
            t.PRICING_CARD.SCHEDULED(e.toLocaleDateString("en-US", m)),
          upgrade: t.PRICING_CARD.UPGRADE,
          downgrade: t.PRICING_CARD.DOWNGRADE,
          switchPlan: t.PRICING_CARD.SWITCH_PLAN,
          getPlan: t.PRICING_CARD.GET_PLAN,
          everythingIn: t.PRICING_CARD.EVERYTHING_IN,
          essentials: t.PRICING_CARD.EXPLORE_WHATS_POSSIBLE,
          credits: t.PRICING_CARD.CREDITS,
          creditsPerMonth: t.PLAN_CREDITS_NOTE.Starter.suffix,
          bonus: t.PLAN_CREDITS_BONUS_TEXT,
          tierLabel: (e, a) => `${e} credits / month${a ? " (current)" : ""}`,
          outcomes: {
            Starter: t.PLAN_CREDITS_NOTE.Starter.outcome,
            Pro: t.PLAN_CREDITS_NOTE.Pro.outcome,
            Business: t.PLAN_CREDITS_NOTE.Business.outcome,
          },
          features: i.PLAN_FEATURES,
        },
        timer: {
          yearlyEndsIn: t.OFFER_TIMER.PREFIX,
          dealEndsIn: t.OFFER_TIMER.DEAL_PREFIX,
          hrs: t.OFFER_TIMER.HRS,
          min: t.OFFER_TIMER.MIN,
          secs: t.OFFER_TIMER.SECS,
        },
        deal: {
          name: (e) => e,
          bannerName: s.ANNOUNCEMENT_BAR.dealPrefix,
          endingSoon: s.ANNOUNCEMENT_BAR.prefix,
          endsIn: s.ANNOUNCEMENT_BAR.endsIn,
          dismissAria: "Dismiss deal banner",
        },
        abandon: {
          oneTimeOffer: "One time offer",
          title: (e, a) => `${e}% off ${a}, just for you`,
          firstMonth: "first month",
          claim: (e) => `Claim ${e}% off`,
          noThanks: "No thanks",
        },
        promo: {
          tagline: t.PRICING_PROMO.TAGLINE,
          taglineShort: "Build more. Spend less. On annual.",
          offerLabel: t.PRICING_PROMO.OFFER_LABEL,
          units: t.PRICING_PROMO.UNITS,
          title: t.PRICING_PROMO.TITLE,
          subtitle: t.PRICING_PROMO.SUBTITLE,
          guaranteeTitle: t.PRICING_PROMO.GUARANTEE_TITLE,
          guaranteeBody: t.PRICING_PROMO.GUARANTEE_BODY,
          terms: "Terms",
        },
        upgrade: {
          plan: l.COMMON_STRINGS.buttons.UPGRADE_PLAN,
          short: u.LAYOUT_STRINGS.credits.upgrade,
        },
        planChange: {
          notInYourCurrency: t.PLAN_CHANGE.NOT_IN_YOUR_CURRENCY,
          upgradeTitle: t.PLAN_CHANGE.UPGRADE_TITLE,
          upgradeDescription: t.PLAN_CHANGE.UPGRADE_DESCRIPTION,
          upgradeConfirm: t.PLAN_CHANGE.UPGRADE_CONFIRM,
          payAnotherWay: "Pay another way",
          downgradeTitle: t.PLAN_CHANGE.DOWNGRADE_TITLE,
          downgradeDescription: (e) =>
            t.PLAN_CHANGE.DOWNGRADE_DESCRIPTION(
              e ? e.toLocaleDateString("en-US", f) : null,
            ),
          downgradeConfirm: t.PLAN_CHANGE.DOWNGRADE_CONFIRM,
          cancel: d.UI_STRINGS.modals.confirmation.cancelButton,
          loading: t.PLAN_CHANGE.LOADING,
          upgraded: t.PLAN_CHANGE.UPGRADED,
          downgradeScheduled: (e, a) =>
            t.PLAN_CHANGE.DOWNGRADE_SCHEDULED(
              e,
              a ? a.toLocaleDateString("en-US", f) : null,
            ),
          pendingCancelled: t.PLAN_CHANGE.PENDING_CANCELLED,
          resumed: t.PLAN_CHANGE.RESUMED,
          unchanged: t.PLAN_CHANGE.UNCHANGED,
          cardDeclined: t.PLAN_CHANGE.CARD_DECLINED,
          pastDue: t.PLAN_CHANGE.PAST_DUE,
          updatePayment: t.PLAN_CHANGE.UPDATE_PAYMENT,
          failed: t.PLAN_CHANGE.FAILED,
        },
        checkout: {
          processing: t.CHECKOUT_STATUS.PROCESSING,
          failed: t.CHECKOUT_STATUS.FAILED,
          tryAgain: t.CHECKOUT_STATUS.TRY_AGAIN,
        },
      },
      C = "Black Friday deal",
      I = "Cyber Monday deal",
      R = ["Tuesday", "Wednesday", "Thursday", "Friday"],
      N = (e) => Object.fromEntries(R.map((a) => [`Cyber ${a} deal`, e(a)])),
      O = "Cyber Week deal",
      D = "Last Chance deal",
      T = "Christmas deal",
      S = "Year-End deal",
      y = "Holiday deal",
      v = "New Year deal",
      _ = "End of Year Sale",
      L = (e, a) => (r) => e[r] ?? a(r),
      M = {
        paywall: {
          title: "Desbloquea tu sitio web.",
          button: "DESBLOQUEAR AHORA",
          guarantee: "Cancela cuando quieras. Garantía de reembolso de 14 días",
          guaranteeFrom: (e) =>
            `Desde ${e}/mes. Cancela cuando quieras. Garant\xeda de reembolso de 14 d\xedas`,
          benefits: [
            "Publica tu sitio web en minutos",
            "Edita lo que quieras con IA",
            "Dominio gratis, o conecta el tuyo",
            "Hosting seguro gratis, SEO sin esfuerzo",
          ],
          socialProof: "+250 mil usuarios confían",
        },
        header: {
          default: { before: "Encuentra el plan", after: "ideal para ti." },
          paid: { before: "¿Listo para", after: "más?" },
          paidDescription:
            "Mejora para tener más créditos y funciones, o cambia de plan cuando quieras.",
          paywall: { before: "Desbloquea tu", after: "sitio web." },
          outOfCredits: { before: "Ya no te quedan", after: "créditos." },
          outOfFreeCredits: {
            before: "Ya no te quedan",
            after: "créditos gratis.",
          },
          freeUsed: { before: "Has usado tus", after: "créditos gratis." },
          outOfCreditsDescription:
            "Mejora tu plan para seguir creando tu sitio.",
          freeResetAt: (e) =>
            `Se renuevan ${A("es", e)}. Mejora tu plan para seguir editando ya.`,
          freeResetOn: (e) =>
            `Se renuevan ${E(b("es", e, p))} Mejora tu plan para seguir editando ya.`,
        },
        modal: {
          closeAria: "Cerrar planes",
          description:
            "Más de 250 mil usuarios confían en nosotros. Cancela cuando quieras, garantía de reembolso de 14 días*",
          refundLabel: "*Condiciones de la garantía de reembolso",
          termsLabel: "Términos del servicio",
          privacyLabel: "Política de privacidad",
          loadingAria: "Cargando planes",
          emptyTitle: "No hay planes disponibles",
          emptyDescription: "Inténtalo de nuevo más tarde",
          carouselAria: "Carrusel de planes",
        },
        selector: {
          monthly: "Mensual",
          yearly: "Anual",
          saveMonthly: "Ahorra 10%",
          saveYearly: "-80%",
          savePercent: (e) => `-${e}%`,
        },
        card: {
          current: "ACTUAL",
          bestValue: "MEJOR PRECIO",
          perMonth: "/mes",
          perMonthShort: "/mes",
          billedYearly: "facturado anualmente",
          loading: "Cargando",
          currentPlan: "Plan actual",
          reactivate: "Reactivar",
          scheduled: (e) => `Empieza ${b("es", e, m)}`,
          upgrade: "Mejorar plan",
          downgrade: "Bajar de plan",
          switchPlan: "Cambiar de plan",
          getPlan: (e) => `Elegir ${e}`,
          everythingIn: (e) => `Todo lo de ${e}, y adem\xe1s:`,
          essentials: "Lo esencial:",
          credits: (e) => `${h("es", e)} cr\xe9ditos`,
          creditsPerMonth: "al mes",
          bonus: (e) => `+ ${h("es", e)} cr\xe9ditos extra el primer mes`,
          tierLabel: (e, a) =>
            `${h("es", e)} cr\xe9ditos / mes${a ? " (actual)" : ""}`,
          outcomes: {
            Starter: "Para tu primera web",
            Pro: "Para webs pulidas que crecen",
            Business: "Para negocios ambiciosos",
          },
          features: {
            Starter: [
              "Publica tu sitio web en minutos",
              "Edita lo que quieras con IA",
              "Dominio gratis, o conecta el tuyo",
              "Hosting seguro gratis, SEO sin esfuerzo",
              'Quita la insignia "Built with Webild"',
              "Generación de imágenes con IA",
              "Formularios de contacto integrados",
            ],
            Pro: [
              "El doble de créditos que Starter",
              "IA más rápida y potente",
              "Plantillas premium",
              "Modo 3D para sitios dignos de premio",
              "Animaciones y efectos avanzados",
              "Controla las visitas de tu web",
              "Soporte prioritario",
            ],
            Business: [
              "5 veces más créditos que Starter",
              "Sitios web ilimitados",
              "Transfiere sitios y exporta el código",
              "Ideal para negocios ambiciosos y agencias",
              "Cola de generación más rápida",
              "Acceso anticipado a novedades",
              "Soporte personalizado",
            ],
          },
        },
        timer: {
          yearlyEndsIn: "El descuento anual termina en",
          dealEndsIn: (e) => `${e}: termina en`,
          hrs: "h",
          min: "min",
          secs: "s",
        },
        deal: {
          name: L(
            {
              [C]: "Oferta Black Friday",
              [I]: "Oferta Cyber Monday",
              ...N((e) => `Oferta Cyber ${e}`),
              [O]: "Oferta Cyber Week",
              [D]: "Oferta de última oportunidad",
              [y]: "Oferta de las fiestas",
              [T]: "Oferta de Navidad",
              [S]: "Oferta de fin de año",
              [v]: "Oferta de Año Nuevo",
              [_]: "Rebajas de fin de año",
            },
            (e) => e,
          ),
          bannerName: L(
            {
              [y]: "ESPECIAL NAVIDAD",
              [v]: "ESPECIAL AÑO NUEVO",
              [_]: "REBAJAS DE FIN DE AÑO",
            },
            s.ANNOUNCEMENT_BAR.dealPrefix,
          ),
          endingSoon: "Termina pronto:",
          endsIn: (e) => `\xb7 termina en ${e}`,
          dismissAria: "Cerrar oferta",
        },
        abandon: {
          oneTimeOffer: "Oferta única",
          title: (e, a) => `${e}% de descuento en ${a}, solo para ti`,
          firstMonth: "primer mes",
          claim: (e) => `Obtener ${e}% de descuento`,
          noThanks: "No, gracias",
        },
        promo: {
          tagline: "Crea más. Gasta menos. En planes anuales.",
          taglineShort: "Crea más. Gasta menos. En anual.",
          offerLabel: "Última oportunidad",
          units: ["Horas", "Minutos", "Segundos"],
          title: "Todos los planes",
          subtitle:
            "Más de 250 mil usuarios confían en nosotros. Cancela cuando quieras.",
          guaranteeTitle: "Garantía de reembolso de 14 días",
          guaranteeBody: "¿No es para ti? Te devolvemos todo",
          terms: "Términos",
        },
        upgrade: { plan: "Mejorar plan", short: "Mejorar plan" },
        planChange: {
          notInYourCurrency:
            "Este plan aún no está disponible en tu moneda. Ponte en contacto con nuestro equipo de soporte para hacer el cambio.",
          upgradeTitle: (e) => `\xbfPasar a ${e}?`,
          upgradeDescription:
            "Se te cobrará la diferencia ahora. Tus nuevos créditos se aplican al instante.",
          upgradeConfirm: "Mejorar plan",
          payAnotherWay: "Pagar de otra forma",
          downgradeTitle: (e) => `\xbfCambiar a ${e}?`,
          downgradeDescription: (e) =>
            e
              ? `Tu plan cambia ${b("es", e, f)}. Mantienes tu plan actual hasta entonces.`
              : "Tu plan cambia en tu próxima renovación. Mantienes tu plan actual hasta entonces.",
          downgradeConfirm: "Cambiar de plan",
          cancel: "Cancelar",
          loading: "Actualizando...",
          upgraded: (e) =>
            `Ahora tienes el plan ${e}. Tus nuevos cr\xe9ditos est\xe1n listos.`,
          downgradeScheduled: (e, a) =>
            a
              ? `Tu plan cambia a ${e} ${b("es", a, f)}.`
              : `Tu plan cambia a ${e} en tu pr\xf3xima renovaci\xf3n.`,
          pendingCancelled:
            "Cambio programado cancelado. Mantienes tu plan actual.",
          resumed: "Tu plan vuelve a estar activo.",
          unchanged: "Ya tienes este plan.",
          cardDeclined: "Se rechazó tu tarjeta. No se cambió nada.",
          pastDue: "Tu último pago falló. Actualiza primero tu método de pago.",
          updatePayment: "Actualizar pago",
          failed: "No se pudo cambiar tu plan. Inténtalo de nuevo.",
        },
        checkout: {
          processing: "Procesando el pago, tu plan se activará en un momento",
          failed:
            "Tu pago no se completó. Inténtalo de nuevo o usa otro método de pago.",
          tryAgain: "Intentar de nuevo",
        },
      },
      $ = {
        paywall: {
          title: "Débloquez votre site web.",
          button: "DÉBLOQUER MAINTENANT",
          guarantee:
            "Résiliable à tout moment. Satisfait ou remboursé pendant 14 jours",
          guaranteeFrom: (e) =>
            `\xc0 partir de ${e}/mois. R\xe9siliable \xe0 tout moment. Satisfait ou rembours\xe9 pendant 14 jours`,
          benefits: [
            "Publiez votre site en quelques minutes",
            "Modifiez tout avec l'IA",
            "Domaine offert, ou connectez le vôtre",
            "Hébergement offert, SEO géré pour vous",
          ],
          socialProof: "Déjà 250 000+ utilisateurs",
        },
        header: {
          default: { before: "Trouvez le forfait", after: "qu'il vous faut." },
          paid: { before: "Prêt à aller", after: "plus loin ?" },
          paidDescription:
            "Passez à un plan supérieur pour plus de crédits et de fonctionnalités, ou changez de plan à tout moment.",
          paywall: { before: "Débloquez votre", after: "site web." },
          outOfCredits: { before: "Vous n'avez plus", after: "de crédits." },
          outOfFreeCredits: {
            before: "Vous n'avez plus",
            after: "de crédits gratuits.",
          },
          freeUsed: {
            before: "Vous avez utilisé",
            after: "vos crédits gratuits.",
          },
          outOfCreditsDescription:
            "Passez à un forfait supérieur pour continuer à créer votre site.",
          freeResetAt: (e) =>
            `Ils se renouvellent ${A("fr", e)}. Passez \xe0 un forfait sup\xe9rieur pour continuer d\xe8s maintenant.`,
          freeResetOn: (e) =>
            `Ils se renouvellent ${E(b("fr", e, p))} Passez \xe0 un forfait sup\xe9rieur pour continuer d\xe8s maintenant.`,
        },
        modal: {
          closeAria: "Fermer les forfaits",
          description:
            "Plus de 250 000 utilisateurs nous font confiance. Résiliable à tout moment, satisfait ou remboursé pendant 14 jours*",
          refundLabel: "*Conditions de la garantie satisfait ou remboursé",
          termsLabel: "Conditions d'utilisation",
          privacyLabel: "Politique de confidentialité",
          loadingAria: "Chargement des forfaits",
          emptyTitle: "Aucun forfait disponible",
          emptyDescription: "Veuillez réessayer plus tard",
          carouselAria: "Carrousel des forfaits",
        },
        selector: {
          monthly: "Mensuel",
          yearly: "Annuel",
          saveMonthly: "Économisez 10 %",
          saveYearly: "-80 %",
          savePercent: (e) => `-${e}\xa0%`,
        },
        card: {
          current: "ACTUEL",
          bestValue: "MEILLEURE OFFRE",
          perMonth: "/mois",
          perMonthShort: "/mois",
          billedYearly: "facturé annuellement",
          loading: "Chargement",
          currentPlan: "Forfait actuel",
          reactivate: "Réactiver",
          scheduled: (e) => `Commence ${b("fr", e, m)}`,
          upgrade: "Passer à ce forfait",
          downgrade: "Passer à ce forfait",
          switchPlan: "Changer de forfait",
          getPlan: (e) => `Choisir ${e}`,
          everythingIn: (e) => `Tout ce qu'inclut ${e}, et en plus\xa0:`,
          essentials: "L'essentiel :",
          credits: (e) => `${h("fr", e)} cr\xe9dits`,
          creditsPerMonth: "par mois",
          bonus: (e) => `+ ${h("fr", e)} cr\xe9dits bonus le premier mois`,
          tierLabel: (e, a) =>
            `${h("fr", e)} cr\xe9dits / mois${a ? " (actuel)" : ""}`,
          outcomes: {
            Starter: "Pour un premier site",
            Pro: "Pour des sites soignés",
            Business: "Pour les entreprises ambitieuses",
          },
          features: {
            Starter: [
              "Publiez votre site en quelques minutes",
              "Modifiez tout avec l'IA",
              "Domaine offert, ou connectez le vôtre",
              "Hébergement offert, SEO géré pour vous",
              "Retirez le badge « Built with Webild »",
              "Génération d'images par IA",
              "Formulaires de contact intégrés",
            ],
            Pro: [
              "2 fois plus de crédits que Starter",
              "Une IA plus rapide et plus puissante",
              "Modèles premium",
              "Mode 3D pour des sites primés",
              "Animations et interactions avancées",
              "Suivez les statistiques de votre site",
              "Support prioritaire",
            ],
            Business: [
              "5 fois plus de crédits que Starter",
              "Sites illimités",
              "Transfert de sites et export du code",
              "Pour les entreprises et agences ambitieuses",
              "Génération prioritaire",
              "Accès anticipé aux nouveautés",
              "Support personnalisé",
            ],
          },
        },
        timer: {
          yearlyEndsIn: "La remise annuelle se termine dans",
          dealEndsIn: (e) => `${e}\xa0: fin dans`,
          hrs: "h",
          min: "min",
          secs: "s",
        },
        deal: {
          name: L(
            {
              [C]: "Offre Black Friday",
              [I]: "Offre Cyber Monday",
              ...N((e) => `Offre Cyber ${e}`),
              [O]: "Offre Cyber Week",
              [D]: "Offre dernière chance",
              [y]: "Offre des fêtes",
              [T]: "Offre de Noël",
              [S]: "Offre de fin d'année",
              [v]: "Offre du Nouvel An",
              [_]: "Soldes de fin d'année",
            },
            (e) => e,
          ),
          bannerName: L(
            {
              [y]: "OFFRE DES FÊTES",
              [v]: "NOUVEL AN",
              [_]: "SOLDES DE FIN D'ANNÉE",
            },
            s.ANNOUNCEMENT_BAR.dealPrefix,
          ),
          endingSoon: "Fin imminente :",
          endsIn: (e) => `\xb7 fin dans ${e}`,
          dismissAria: "Fermer l'offre",
        },
        abandon: {
          oneTimeOffer: "Offre unique",
          title: (e, a) => `-${e}\xa0% sur ${a}, rien que pour vous`,
          firstMonth: "premier mois",
          claim: (e) => `Profiter de -${e}\xa0%`,
          noThanks: "Non merci",
        },
        promo: {
          tagline: "Créez plus. Dépensez moins. Sur les plans annuels.",
          taglineShort: "Créez plus. Dépensez moins. En annuel.",
          offerLabel: "Dernière chance",
          units: ["Heures", "Minutes", "Secondes"],
          title: "Tous les plans",
          subtitle:
            "Plus de 250 000 utilisateurs nous font confiance. Résiliable à tout moment.",
          guaranteeTitle: "Satisfait ou remboursé pendant 14 jours",
          guaranteeBody: "Pas convaincu ? Remboursement intégral",
          terms: "Conditions",
        },
        upgrade: { plan: "Mettre à niveau", short: "Mettre à niveau" },
        planChange: {
          notInYourCurrency:
            "Ce forfait n'est pas encore disponible dans votre devise. Contactez le support pour changer de forfait.",
          upgradeTitle: (e) => `Passer \xe0 ${e}\xa0?`,
          upgradeDescription:
            "La différence vous sera facturée maintenant. Vos nouveaux crédits sont disponibles tout de suite.",
          upgradeConfirm: "Passer au forfait supérieur",
          payAnotherWay: "Payer autrement",
          downgradeTitle: (e) => `Passer \xe0 ${e}\xa0?`,
          downgradeDescription: (e) =>
            e
              ? `Votre forfait change ${b("fr", e, f)}. Vous gardez votre forfait actuel d'ici l\xe0.`
              : "Votre forfait change à votre prochain renouvellement. Vous gardez votre forfait actuel d'ici là.",
          downgradeConfirm: "Changer de forfait",
          cancel: "Annuler",
          loading: "Mise à jour...",
          upgraded: (e) =>
            `Votre forfait ${e} est actif. Vos nouveaux cr\xe9dits sont pr\xeats.`,
          downgradeScheduled: (e, a) =>
            a
              ? `Votre forfait passe \xe0 ${e} ${b("fr", a, f)}.`
              : `Votre forfait passe \xe0 ${e} \xe0 votre prochain renouvellement.`,
          pendingCancelled:
            "Changement prévu annulé. Vous gardez votre forfait actuel.",
          resumed: "Votre forfait est de nouveau actif.",
          unchanged: "Vous avez déjà ce forfait.",
          cardDeclined: "Votre carte a été refusée. Rien n'a été modifié.",
          pastDue:
            "Votre dernier paiement a échoué. Mettez d'abord à jour votre moyen de paiement.",
          updatePayment: "Mettre à jour le paiement",
          failed: "Impossible de changer votre forfait. Veuillez réessayer.",
        },
        checkout: {
          processing:
            "Paiement en cours, votre forfait sera actif dans un instant",
          failed:
            "Votre paiement n'a pas abouti. Réessayez ou utilisez un autre moyen de paiement.",
          tryAgain: "Réessayer",
        },
      },
      G = {
        en: P,
        es: M,
        fr: $,
        it: {
          paywall: {
            title: "Sblocca il tuo sito web.",
            button: "SBLOCCA ORA",
            guarantee:
              "Disdici quando vuoi. Soddisfatti o rimborsati entro 14 giorni",
            guaranteeFrom: (e) =>
              `Da ${e}/mese. Disdici quando vuoi. Soddisfatti o rimborsati entro 14 giorni`,
            benefits: [
              "Pubblica il tuo sito in pochi minuti",
              "Modifica tutto con l'IA",
              "Dominio gratuito, o collega il tuo",
              "Hosting sicuro gratuito, al SEO pensiamo noi",
            ],
            socialProof: "Scelto da 250.000+ utenti",
          },
          header: {
            default: { before: "Trova il piano", after: "giusto per te." },
            paid: { before: "Pronto per", after: "di più?" },
            paidDescription:
              "Fai l'upgrade per avere più crediti e funzionalità, o cambia piano quando vuoi.",
            paywall: { before: "Sblocca il tuo", after: "sito web." },
            outOfCredits: { before: "Hai esaurito", after: "i crediti." },
            outOfFreeCredits: {
              before: "Hai esaurito",
              after: "i crediti gratuiti.",
            },
            freeUsed: {
              before: "Hai usato i tuoi",
              after: "crediti gratuiti.",
            },
            outOfCreditsDescription:
              "Passa a un piano superiore per continuare a creare il tuo sito.",
            freeResetAt: (e) =>
              `Si rinnovano ${A("it", e)}. Passa a un piano superiore per continuare subito.`,
            freeResetOn: (e) =>
              `Si rinnovano ${E(b("it", e, p))} Passa a un piano superiore per continuare subito.`,
          },
          modal: {
            closeAria: "Chiudi piani",
            description:
              "Oltre 250.000 utenti si fidano di noi. Disdici quando vuoi, soddisfatti o rimborsati entro 14 giorni*",
            refundLabel: "*Termini della garanzia soddisfatti o rimborsati",
            termsLabel: "Termini di servizio",
            privacyLabel: "Informativa sulla privacy",
            loadingAria: "Caricamento dei piani",
            emptyTitle: "Nessun piano disponibile",
            emptyDescription: "Riprova più tardi",
            carouselAria: "Carosello dei piani",
          },
          selector: {
            monthly: "Mensile",
            yearly: "Annuale",
            saveMonthly: "Risparmia il 10%",
            saveYearly: "-80%",
            savePercent: (e) => `-${e}%`,
          },
          card: {
            current: "ATTUALE",
            bestValue: "MIGLIOR OFFERTA",
            perMonth: "/mese",
            perMonthShort: "/mese",
            billedYearly: "fatturato annualmente",
            loading: "Caricamento",
            currentPlan: "Piano attuale",
            reactivate: "Riattiva",
            scheduled: (e) => `Inizia ${b("it", e, m)}`,
            upgrade: "Fai l'upgrade",
            downgrade: "Fai il downgrade",
            switchPlan: "Cambia piano",
            getPlan: (e) => `Scegli ${e}`,
            everythingIn: (e) => `Tutto ci\xf2 che offre ${e}, e in pi\xf9:`,
            essentials: "L'essenziale:",
            credits: (e) => `${h("it", e)} crediti`,
            creditsPerMonth: "al mese",
            bonus: (e) => `+ ${h("it", e)} crediti bonus il primo mese`,
            tierLabel: (e, a) =>
              `${h("it", e)} crediti / mese${a ? " (attuale)" : ""}`,
            outcomes: {
              Starter: "Per il tuo primo sito",
              Pro: "Per siti curati in crescita",
              Business: "Per aziende ambiziose",
            },
            features: {
              Starter: [
                "Pubblica il tuo sito in pochi minuti",
                "Modifica tutto con l'IA",
                "Dominio gratuito, o collega il tuo",
                "Hosting sicuro gratuito, al SEO pensiamo noi",
                'Rimuovi il badge "Built with Webild"',
                "Generazione di immagini con IA",
                "Moduli di contatto integrati",
              ],
              Pro: [
                "Il doppio dei crediti di Starter",
                "IA più veloce e potente",
                "Modelli premium",
                "Modalità 3D per siti da premio",
                "Animazioni e interazioni avanzate",
                "Monitora le statistiche del tuo sito",
                "Assistenza prioritaria",
              ],
              Business: [
                "5 volte più crediti di Starter",
                "Siti illimitati",
                "Trasferisci siti ed esporta il codice",
                "Ideale per aziende ambiziose e agenzie",
                "La coda di generazione più veloce",
                "Accesso anticipato alle novità",
                "Assistenza dedicata",
              ],
            },
          },
          timer: {
            yearlyEndsIn: "Lo sconto annuale termina tra",
            dealEndsIn: (e) => `${e}: termina tra`,
            hrs: "h",
            min: "min",
            secs: "s",
          },
          deal: {
            name: L(
              {
                [C]: "Offerta Black Friday",
                [I]: "Offerta Cyber Monday",
                ...N((e) => `Offerta Cyber ${e}`),
                [O]: "Offerta Cyber Week",
                [D]: "Offerta ultima occasione",
                [y]: "Offerta delle feste",
                [T]: "Offerta di Natale",
                [S]: "Offerta di fine anno",
                [v]: "Offerta di Capodanno",
                [_]: "Saldi di fine anno",
              },
              (e) => e,
            ),
            bannerName: L(
              { [y]: "NATALE", [v]: "CAPODANNO", [_]: "SALDI DI FINE ANNO" },
              s.ANNOUNCEMENT_BAR.dealPrefix,
            ),
            endingSoon: "Sta per finire:",
            endsIn: (e) => `\xb7 termina tra ${e}`,
            dismissAria: "Chiudi offerta",
          },
          abandon: {
            oneTimeOffer: "Offerta unica",
            title: (e, a) => `${e}% di sconto su ${a}, solo per te`,
            firstMonth: "primo mese",
            claim: (e) => `Ottieni il ${e}% di sconto`,
            noThanks: "No, grazie",
          },
          promo: {
            tagline: "Crea di più. Spendi meno. Sui piani annuali.",
            taglineShort: "Crea di più. Spendi meno. In annuale.",
            offerLabel: "Ultima occasione",
            units: ["Ore", "Minuti", "Secondi"],
            title: "Tutti i piani",
            subtitle:
              "Oltre 250.000 utenti si fidano di noi. Disdici quando vuoi.",
            guaranteeTitle: "Soddisfatti o rimborsati entro 14 giorni",
            guaranteeBody: "Non fa per te? Rimborso completo",
            terms: "Termini",
          },
          upgrade: { plan: "Fai l'upgrade", short: "Fai l'upgrade" },
          planChange: {
            notInYourCurrency:
              "Questo piano non è ancora disponibile nella tua valuta. Contatta l'assistenza per cambiarlo.",
            upgradeTitle: (e) => `Passare a ${e}?`,
            upgradeDescription:
              "Ti verrà addebitata ora la differenza. I nuovi crediti sono attivi da subito.",
            upgradeConfirm: "Fai l'upgrade",
            payAnotherWay: "Paga in un altro modo",
            downgradeTitle: (e) => `Passare a ${e}?`,
            downgradeDescription: (e) =>
              e
                ? `Il tuo piano cambia ${b("it", e, f)}. Mantieni il piano attuale fino ad allora.`
                : "Il tuo piano cambia al prossimo rinnovo. Mantieni il piano attuale fino ad allora.",
            downgradeConfirm: "Cambia piano",
            cancel: "Annulla",
            loading: "Aggiornamento...",
            upgraded: (e) =>
              `Ora hai il piano ${e}. I tuoi nuovi crediti sono pronti.`,
            downgradeScheduled: (e, a) =>
              a
                ? `Il tuo piano passa a ${e} ${b("it", a, f)}.`
                : `Il tuo piano passa a ${e} al prossimo rinnovo.`,
            pendingCancelled:
              "Modifica programmata annullata. Mantieni il piano attuale.",
            resumed: "Il tuo piano è di nuovo attivo.",
            unchanged: "Hai già questo piano.",
            cardDeclined:
              "La tua carta è stata rifiutata. Non è stato modificato nulla.",
            pastDue:
              "L'ultimo pagamento non è andato a buon fine. Aggiorna prima il metodo di pagamento.",
            updatePayment: "Aggiorna pagamento",
            failed: "Impossibile cambiare il piano. Riprova.",
          },
          checkout: {
            processing:
              "Pagamento in corso, il tuo piano si attiva tra un attimo",
            failed:
              "Il pagamento non è andato a buon fine. Riprova o usa un altro metodo di pagamento.",
            tryAgain: "Riprova",
          },
        },
        "pt-BR": {
          paywall: {
            title: "Desbloqueie seu site.",
            button: "DESBLOQUEAR AGORA",
            guarantee:
              "Cancele quando quiser. Garantia de reembolso de 14 dias",
            guaranteeFrom: (e) =>
              `A partir de ${e}/m\xeas. Cancele quando quiser. Garantia de reembolso de 14 dias`,
            benefits: [
              "Publique seu site em minutos",
              "Edite tudo com IA",
              "Domínio grátis, ou conecte o seu",
              "Hospedagem grátis, SEO por nossa conta",
            ],
            socialProof: "+250 mil usuários confiam",
          },
          header: {
            default: { before: "Encontre o plano", after: "ideal para você." },
            paid: { before: "Pronto para", after: "mais?" },
            paidDescription:
              "Faça upgrade para ter mais créditos e recursos, ou mude de plano quando quiser.",
            paywall: { before: "Desbloqueie", after: "seu site." },
            outOfCredits: { before: "Seus créditos", after: "acabaram." },
            outOfFreeCredits: {
              before: "Seus créditos grátis",
              after: "acabaram.",
            },
            freeUsed: { before: "Você usou seus", after: "créditos grátis." },
            outOfCreditsDescription:
              "Faça upgrade para continuar criando seu site.",
            freeResetAt: (e) =>
              `Seus cr\xe9ditos se renovam ${A("pt-BR", e)}. Fa\xe7a upgrade para continuar editando agora.`,
            freeResetOn: (e) =>
              `Seus cr\xe9ditos se renovam ${E(b("pt-BR", e, p))} Fa\xe7a upgrade para continuar editando agora.`,
          },
          modal: {
            closeAria: "Fechar planos",
            description:
              "Mais de 250 mil usuários confiam em nós. Cancele quando quiser, garantia de reembolso de 14 dias*",
            refundLabel: "*Termos da garantia de reembolso",
            termsLabel: "Termos de Serviço",
            privacyLabel: "Política de Privacidade",
            loadingAria: "Carregando planos",
            emptyTitle: "Nenhum plano disponível",
            emptyDescription: "Tente novamente mais tarde",
            carouselAria: "Carrossel de planos",
          },
          selector: {
            monthly: "Mensal",
            yearly: "Anual",
            saveMonthly: "Economize 10%",
            saveYearly: "80% OFF",
            savePercent: (e) => `${e}% OFF`,
          },
          card: {
            current: "ATUAL",
            bestValue: "MAIS VANTAJOSO",
            perMonth: "/mês",
            perMonthShort: "/mês",
            billedYearly: "cobrado anualmente",
            loading: "Carregando",
            currentPlan: "Plano atual",
            reactivate: "Reativar",
            scheduled: (e) => `Come\xe7a ${b("pt-BR", e, m)}`,
            upgrade: "Fazer upgrade",
            downgrade: "Fazer downgrade",
            switchPlan: "Trocar de plano",
            getPlan: (e) => `Assinar ${e}`,
            everythingIn: (e) => `Tudo do ${e}, e mais:`,
            essentials: "O essencial:",
            credits: (e) => `${h("pt-BR", e)} cr\xe9ditos`,
            creditsPerMonth: "por mês",
            bonus: (e) =>
              `+ ${h("pt-BR", e)} cr\xe9ditos b\xf4nus no primeiro m\xeas`,
            tierLabel: (e, a) =>
              `${h("pt-BR", e)} cr\xe9ditos / m\xeas${a ? " (atual)" : ""}`,
            outcomes: {
              Starter: "Para seu primeiro site",
              Pro: "Para sites caprichados",
              Business: "Para negócios ambiciosos",
            },
            features: {
              Starter: [
                "Publique seu site em minutos",
                "Edite tudo com IA",
                "Domínio grátis, ou conecte o seu",
                "Hospedagem grátis, SEO por nossa conta",
                'Remova o selo "Built with Webild"',
                "Geração de imagens com IA",
                "Formulários de contato integrados",
              ],
              Pro: [
                "O dobro de créditos do Starter",
                "IA mais rápida e poderosa",
                "Templates premium",
                "Modo 3D para sites dignos de prêmio",
                "Animações e interações avançadas",
                "Acompanhe as estatísticas do seu site",
                "Suporte prioritário",
              ],
              Business: [
                "5x mais créditos que o Starter",
                "Sites ilimitados",
                "Transfira sites e exporte o código",
                "Ideal para negócios ambiciosos e agências",
                "Fila de geração mais rápida",
                "Acesso antecipado a novidades",
                "Suporte personalizado",
              ],
            },
          },
          timer: {
            yearlyEndsIn: "O desconto anual termina em",
            dealEndsIn: (e) => `${e}: termina em`,
            hrs: "h",
            min: "min",
            secs: "s",
          },
          deal: {
            name: L(
              {
                [C]: "Oferta Black Friday",
                [I]: "Oferta Cyber Monday",
                ...N((e) => `Oferta Cyber ${e}`),
                [O]: "Oferta Cyber Week",
                [D]: "Oferta última chance",
                [y]: "Oferta das festas",
                [T]: "Oferta de Natal",
                [S]: "Oferta de fim de ano",
                [v]: "Oferta de Ano Novo",
                [_]: "Promoção de fim de ano",
              },
              (e) => e,
            ),
            bannerName: L(
              {
                [y]: "ESPECIAL DE NATAL",
                [v]: "ESPECIAL DE ANO NOVO",
                [_]: "PROMOÇÃO DE FIM DE ANO",
              },
              s.ANNOUNCEMENT_BAR.dealPrefix,
            ),
            endingSoon: "Termina em breve:",
            endsIn: (e) => `\xb7 termina em ${e}`,
            dismissAria: "Fechar oferta",
          },
          abandon: {
            oneTimeOffer: "Oferta única",
            title: (e, a) => `${e}% de desconto no ${a}, s\xf3 para voc\xea`,
            firstMonth: "primeiro mês",
            claim: (e) => `Garantir ${e}% de desconto`,
            noThanks: "Não, obrigado",
          },
          promo: {
            tagline: "Crie mais. Gaste menos. Nos planos anuais.",
            taglineShort: "Crie mais. Gaste menos. No anual.",
            offerLabel: "Última chance",
            units: ["Horas", "Minutos", "Segundos"],
            title: "Todos os planos",
            subtitle:
              "Mais de 250 mil usuários confiam em nós. Cancele quando quiser.",
            guaranteeTitle: "Garantia de reembolso de 14 dias",
            guaranteeBody: "Não gostou? Reembolso total",
            terms: "Termos",
          },
          upgrade: { plan: "Fazer upgrade", short: "Fazer upgrade" },
          planChange: {
            notInYourCurrency:
              "Este plano ainda não está disponível na sua moeda. Fale com o suporte para trocar.",
            upgradeTitle: (e) => `Fazer upgrade para o ${e}?`,
            upgradeDescription:
              "Você vai pagar a diferença agora. Seus novos créditos ficam disponíveis na hora.",
            upgradeConfirm: "Fazer upgrade",
            payAnotherWay: "Pagar de outra forma",
            downgradeTitle: (e) => `Trocar para o ${e}?`,
            downgradeDescription: (e) =>
              e
                ? `Seu plano muda ${b("pt-BR", e, f)}. Voc\xea mant\xe9m o plano atual at\xe9 l\xe1.`
                : "Seu plano muda na próxima renovação. Você mantém o plano atual até lá.",
            downgradeConfirm: "Trocar de plano",
            cancel: "Cancelar",
            loading: "Atualizando...",
            upgraded: (e) =>
              `Agora voc\xea est\xe1 no ${e}. Seus novos cr\xe9ditos est\xe3o prontos.`,
            downgradeScheduled: (e, a) =>
              a
                ? `Seu plano muda para o ${e} ${b("pt-BR", a, f)}.`
                : `Seu plano muda para o ${e} na pr\xf3xima renova\xe7\xe3o.`,
            pendingCancelled:
              "Mudança agendada cancelada. Você mantém o plano atual.",
            resumed: "Seu plano está ativo de novo.",
            unchanged: "Você já está neste plano.",
            cardDeclined: "Seu cartão foi recusado. Nada foi alterado.",
            pastDue:
              "Seu último pagamento falhou. Atualize primeiro sua forma de pagamento.",
            updatePayment: "Atualizar pagamento",
            failed: "Não foi possível mudar seu plano. Tente novamente.",
          },
          checkout: {
            processing:
              "Processando o pagamento, seu plano será liberado em instantes",
            failed:
              "Seu pagamento não foi concluído. Tente novamente ou use outra forma de pagamento.",
            tryAgain: "Tentar novamente",
          },
        },
        "pt-PT": {
          paywall: {
            title: "Desbloqueia o teu site.",
            button: "DESBLOQUEAR AGORA",
            guarantee:
              "Cancela quando quiseres. Garantia de reembolso de 14 dias",
            guaranteeFrom: (e) =>
              `Desde ${e}/m\xeas. Cancela quando quiseres. Garantia de reembolso de 14 dias`,
            benefits: [
              "Publica o teu site em minutos",
              "Edita tudo com IA",
              "Domínio grátis, ou liga o teu",
              "Alojamento seguro grátis, SEO por nossa conta",
            ],
            socialProof: "+250 mil utilizadores confiam",
          },
          header: {
            default: { before: "Encontra o plano", after: "ideal para ti." },
            paid: { before: "Pronto para", after: "mais?" },
            paidDescription:
              "Faz upgrade para teres mais créditos e funcionalidades, ou muda de plano quando quiseres.",
            paywall: { before: "Desbloqueia", after: "o teu site." },
            outOfCredits: { before: "Ficaste sem", after: "créditos." },
            outOfFreeCredits: {
              before: "Ficaste sem",
              after: "créditos grátis.",
            },
            freeUsed: { before: "Usaste os teus", after: "créditos grátis." },
            outOfCreditsDescription:
              "Faz upgrade para continuares a criar o teu site.",
            freeResetAt: (e) =>
              `Os cr\xe9ditos renovam-se ${A("pt-PT", e)}. Faz upgrade para continuares a editar j\xe1.`,
            freeResetOn: (e) =>
              `Os cr\xe9ditos renovam-se ${E(b("pt-PT", e, p))} Faz upgrade para continuares a editar j\xe1.`,
          },
          modal: {
            closeAria: "Fechar planos",
            description:
              "Mais de 250 mil utilizadores confiam em nós. Cancela quando quiseres, garantia de reembolso de 14 dias*",
            refundLabel: "*Termos da garantia de reembolso",
            termsLabel: "Termos de Serviço",
            privacyLabel: "Política de Privacidade",
            loadingAria: "A carregar planos",
            emptyTitle: "Nenhum plano disponível",
            emptyDescription: "Tenta novamente mais tarde",
            carouselAria: "Carrossel de planos",
          },
          selector: {
            monthly: "Mensal",
            yearly: "Anual",
            saveMonthly: "Poupa 10%",
            saveYearly: "-80%",
            savePercent: (e) => `-${e}%`,
          },
          card: {
            current: "ATUAL",
            bestValue: "MELHOR OFERTA",
            perMonth: "/mês",
            perMonthShort: "/mês",
            billedYearly: "faturado anualmente",
            loading: "A carregar",
            currentPlan: "Plano atual",
            reactivate: "Reativar",
            scheduled: (e) => `Come\xe7a ${b("pt-PT", e, m)}`,
            upgrade: "Fazer upgrade",
            downgrade: "Fazer downgrade",
            switchPlan: "Mudar de plano",
            getPlan: (e) => `Escolher ${e}`,
            everythingIn: (e) => `Tudo do ${e}, e ainda:`,
            essentials: "O essencial:",
            credits: (e) => `${h("pt-PT", e)} cr\xe9ditos`,
            creditsPerMonth: "por mês",
            bonus: (e) =>
              `+ ${h("pt-PT", e)} cr\xe9ditos b\xf3nus no primeiro m\xeas`,
            tierLabel: (e, a) =>
              `${h("pt-PT", e)} cr\xe9ditos / m\xeas${a ? " (atual)" : ""}`,
            outcomes: {
              Starter: "Para o seu primeiro site",
              Pro: "Para sites cuidados",
              Business: "Para negócios ambiciosos",
            },
            features: {
              Starter: [
                "Publica o teu site em minutos",
                "Edita tudo com IA",
                "Domínio grátis, ou liga o teu",
                "Alojamento seguro grátis, SEO por nossa conta",
                'Remove o selo "Built with Webild"',
                "Geração de imagens com IA",
                "Formulários de contacto integrados",
              ],
              Pro: [
                "O dobro dos créditos do Starter",
                "IA mais rápida e poderosa",
                "Modelos premium",
                "Modo 3D para sites dignos de prémio",
                "Animações e interações avançadas",
                "Acompanha as estatísticas do teu site",
                "Suporte prioritário",
              ],
              Business: [
                "5x mais créditos do que o Starter",
                "Sites ilimitados",
                "Transfere sites e exporta o código",
                "Ideal para negócios ambiciosos e agências",
                "Fila de geração mais rápida",
                "Acesso antecipado a novidades",
                "Suporte personalizado",
              ],
            },
          },
          timer: {
            yearlyEndsIn: "O desconto anual termina em",
            dealEndsIn: (e) => `${e}: termina em`,
            hrs: "h",
            min: "min",
            secs: "s",
          },
          deal: {
            name: L(
              {
                [C]: "Oferta Black Friday",
                [I]: "Oferta Cyber Monday",
                ...N((e) => `Oferta Cyber ${e}`),
                [O]: "Oferta Cyber Week",
                [D]: "Oferta última chance",
                [y]: "Oferta das festas",
                [T]: "Oferta de Natal",
                [S]: "Oferta de fim de ano",
                [v]: "Oferta de Ano Novo",
                [_]: "Promoção de fim de ano",
              },
              (e) => e,
            ),
            bannerName: L(
              {
                [y]: "ESPECIAL DE NATAL",
                [v]: "ESPECIAL DE ANO NOVO",
                [_]: "PROMOÇÃO DE FIM DE ANO",
              },
              s.ANNOUNCEMENT_BAR.dealPrefix,
            ),
            endingSoon: "Termina em breve:",
            endsIn: (e) => `\xb7 termina em ${e}`,
            dismissAria: "Fechar oferta",
          },
          abandon: {
            oneTimeOffer: "Oferta única",
            title: (e, a) => `${e}% de desconto no ${a}, s\xf3 para ti`,
            firstMonth: "primeiro mês",
            claim: (e) => `Aproveitar ${e}% de desconto`,
            noThanks: "Não, obrigado",
          },
          promo: {
            tagline: "Cria mais. Gasta menos. Nos planos anuais.",
            taglineShort: "Cria mais. Gasta menos. No anual.",
            offerLabel: "Última oportunidade",
            units: ["Horas", "Minutos", "Segundos"],
            title: "Todos os planos",
            subtitle:
              "Mais de 250 mil utilizadores confiam em nós. Cancela quando quiseres.",
            guaranteeTitle: "Garantia de reembolso de 14 dias",
            guaranteeBody: "Não gostaste? Reembolso total",
            terms: "Termos",
          },
          upgrade: { plan: "Fazer upgrade", short: "Fazer upgrade" },
          planChange: {
            notInYourCurrency:
              "Este plano ainda não está disponível na tua moeda. Contacta o suporte para mudares de plano.",
            upgradeTitle: (e) => `Fazer upgrade para o ${e}?`,
            upgradeDescription:
              "Vais pagar a diferença agora. Os teus novos créditos ficam disponíveis de imediato.",
            upgradeConfirm: "Fazer upgrade",
            payAnotherWay: "Pagar de outra forma",
            downgradeTitle: (e) => `Mudar para o ${e}?`,
            downgradeDescription: (e) =>
              e
                ? `O teu plano muda ${b("pt-PT", e, f)}. Mant\xe9ns o plano atual at\xe9 l\xe1.`
                : "O teu plano muda na próxima renovação. Manténs o plano atual até lá.",
            downgradeConfirm: "Mudar de plano",
            cancel: "Cancelar",
            loading: "A atualizar...",
            upgraded: (e) =>
              `Agora est\xe1s no ${e}. Os teus novos cr\xe9ditos est\xe3o prontos.`,
            downgradeScheduled: (e, a) =>
              a
                ? `O teu plano muda para o ${e} ${b("pt-PT", a, f)}.`
                : `O teu plano muda para o ${e} na pr\xf3xima renova\xe7\xe3o.`,
            pendingCancelled:
              "Alteração agendada cancelada. Manténs o plano atual.",
            resumed: "O teu plano está novamente ativo.",
            unchanged: "Já estás neste plano.",
            cardDeclined: "O teu cartão foi recusado. Nada foi alterado.",
            pastDue:
              "O teu último pagamento falhou. Atualiza primeiro o teu método de pagamento.",
            updatePayment: "Atualizar pagamento",
            failed: "Não foi possível mudar o teu plano. Tenta novamente.",
          },
          checkout: {
            processing:
              "A processar o pagamento, o teu plano fica ativo num instante",
            failed:
              "O teu pagamento não foi concluído. Tenta novamente ou usa outro método de pagamento.",
            tryAgain: "Tentar novamente",
          },
        },
        de: {
          paywall: {
            title: "Schalte deine Website frei.",
            button: "JETZT FREISCHALTEN",
            guarantee: "Jederzeit kündbar. 14 Tage Geld-zurück-Garantie",
            guaranteeFrom: (e) =>
              `Ab ${e}/Monat. Jederzeit k\xfcndbar. 14 Tage Geld-zur\xfcck-Garantie`,
            benefits: [
              "Website in Minuten veröffentlichen",
              "Alles mit KI bearbeiten",
              "Gratis-Domain oder eigene verbinden",
              "Gratis-Hosting, SEO machen wir für dich",
            ],
            socialProof: "250.000+ zufriedene Nutzer",
          },
          header: {
            default: { before: "Finde den passenden", after: "Plan für dich." },
            paid: { before: "Bereit für", after: "mehr?" },
            paidDescription:
              "Upgrade für mehr Credits und Funktionen, oder wechsle jederzeit deinen Plan.",
            paywall: { before: "Schalte deine Website", after: "frei." },
            outOfCredits: {
              before: "Deine Credits sind",
              after: "aufgebraucht.",
            },
            outOfFreeCredits: {
              before: "Deine Gratis-Credits sind",
              after: "aufgebraucht.",
            },
            freeUsed: {
              before: "Du hast deine Gratis-Credits",
              after: "verbraucht.",
            },
            outOfCreditsDescription:
              "Jetzt upgraden und weiter an deiner Website bauen.",
            freeResetAt: (e) =>
              `Deine Credits werden ${A("de", e)} wieder aufgef\xfcllt. Jetzt upgraden und sofort weitermachen.`,
            freeResetOn: (e) =>
              `Deine Credits werden ${b("de", e, p)} wieder aufgef\xfcllt. Jetzt upgraden und sofort weitermachen.`,
          },
          modal: {
            closeAria: "Preisübersicht schließen",
            description:
              "Über 250.000 Nutzer vertrauen uns. Jederzeit kündbar, 14 Tage Geld-zurück-Garantie*",
            refundLabel: "*Bedingungen der Geld-zurück-Garantie",
            termsLabel: "Nutzungsbedingungen",
            privacyLabel: "Datenschutzerklärung",
            loadingAria: "Pläne werden geladen",
            emptyTitle: "Keine Pläne verfügbar",
            emptyDescription: "Bitte versuch es später noch einmal",
            carouselAria: "Plan-Karussell",
          },
          selector: {
            monthly: "Monatlich",
            yearly: "Jährlich",
            saveMonthly: "10 % sparen",
            saveYearly: "-80 %",
            savePercent: (e) => `-${e}\xa0%`,
          },
          card: {
            current: "AKTUELL",
            bestValue: "BESTES ANGEBOT",
            perMonth: "/Monat",
            perMonthShort: "/Monat",
            billedYearly: "jährliche Abrechnung",
            loading: "Wird geladen",
            currentPlan: "Aktueller Plan",
            reactivate: "Reaktivieren",
            scheduled: (e) => `Startet ${b("de", e, m)}`,
            upgrade: "Upgraden",
            downgrade: "Downgraden",
            switchPlan: "Plan wechseln",
            getPlan: (e) => `${e} w\xe4hlen`,
            everythingIn: (e) => `Alles aus ${e}, plus:`,
            essentials: "Das Wichtigste:",
            credits: (e) => `${h("de", e)} Credits`,
            creditsPerMonth: "pro Monat",
            bonus: (e) => `+ ${h("de", e)} Bonus-Credits im ersten Monat`,
            tierLabel: (e, a) =>
              `${h("de", e)} Credits / Monat${a ? " (aktuell)" : ""}`,
            outcomes: {
              Starter: "Für deine erste Website",
              Pro: "Für gepflegte Websites",
              Business: "Für ambitionierte Firmen",
            },
            features: {
              Starter: [
                "Website in Minuten veröffentlichen",
                "Alles mit KI bearbeiten",
                "Gratis-Domain oder eigene verbinden",
                "Gratis-Hosting, SEO machen wir für dich",
                "„Built with Webild“-Badge entfernen",
                "KI-Bildgenerierung",
                "Integrierte Kontaktformulare",
              ],
              Pro: [
                "Doppelt so viele Credits wie bei Starter",
                "Schnellere, leistungsstärkere KI",
                "Premium-Vorlagen",
                "3D-Modus für preiswürdige Websites",
                "Erweiterte Animationen & Interaktionen",
                "Website-Statistiken im Blick",
                "Priorisierter Support",
              ],
              Business: [
                "5-mal so viele Credits wie bei Starter",
                "Unbegrenzte Websites",
                "Websites übertragen und Code exportieren",
                "Für ambitionierte Firmen und Agenturen",
                "Schnellste Generierung",
                "Neue Funktionen zuerst",
                "Persönlicher Support",
              ],
            },
          },
          timer: {
            yearlyEndsIn: "Jahresrabatt endet in",
            dealEndsIn: (e) => `${e} endet in`,
            hrs: "Std.",
            min: "Min.",
            secs: "Sek.",
          },
          deal: {
            name: L(
              {
                [C]: "Black-Friday-Angebot",
                [I]: "Cyber-Monday-Angebot",
                ...N((e) => `Cyber-${e}-Angebot`),
                [O]: "Cyber-Week-Angebot",
                [D]: "Letzte-Chance-Angebot",
                [y]: "Festtagsangebot",
                [T]: "Weihnachtsangebot",
                [S]: "Jahresend-Angebot",
                [v]: "Neujahrsangebot",
                [_]: "Jahresend-Sale",
              },
              (e) => e,
            ),
            bannerName: L(
              { [y]: "WEIHNACHTEN", [v]: "NEUJAHR", [_]: "JAHRESEND-SALE" },
              s.ANNOUNCEMENT_BAR.dealPrefix,
            ),
            endingSoon: "Endet bald:",
            endsIn: (e) => `\xb7 endet in ${e}`,
            dismissAria: "Angebotsbanner schließen",
          },
          abandon: {
            oneTimeOffer: "Einmaliges Angebot",
            title: (e, a) => `${e}\xa0% Rabatt auf ${a}, nur f\xfcr dich`,
            firstMonth: "erster Monat",
            claim: (e) => `${e}\xa0% Rabatt sichern`,
            noThanks: "Nein danke",
          },
          promo: {
            tagline: "Mehr bauen. Weniger zahlen. Mit Jahresplänen.",
            taglineShort: "Mehr bauen. Weniger zahlen. Jährlich.",
            offerLabel: "Letzte Chance",
            units: ["Stunden", "Minuten", "Sekunden"],
            title: "Alle Pläne",
            subtitle: "Über 250.000 Nutzer vertrauen uns. Jederzeit kündbar.",
            guaranteeTitle: "14 Tage Geld-zurück-Garantie",
            guaranteeBody: "Nicht das Richtige? Volle Rückerstattung",
            terms: "AGB",
          },
          upgrade: { plan: "Upgraden", short: "Upgraden" },
          planChange: {
            notInYourCurrency:
              "Dieser Plan ist in deiner Währung noch nicht verfügbar. Kontaktiere den Support für einen Wechsel.",
            upgradeTitle: (e) => `Auf ${e} upgraden?`,
            upgradeDescription:
              "Die Differenz wird jetzt abgebucht. Deine neuen Credits sind sofort verfügbar.",
            upgradeConfirm: "Upgraden",
            payAnotherWay: "Anders bezahlen",
            downgradeTitle: (e) => `Zu ${e} wechseln?`,
            downgradeDescription: (e) =>
              e
                ? `Dein Plan \xe4ndert sich ${b("de", e, f)}. Bis dahin beh\xe4ltst du deinen aktuellen Plan.`
                : "Dein Plan ändert sich bei der nächsten Verlängerung. Bis dahin behältst du deinen aktuellen Plan.",
            downgradeConfirm: "Plan wechseln",
            cancel: "Abbrechen",
            loading: "Wird aktualisiert...",
            upgraded: (e) =>
              `Du nutzt jetzt ${e}. Deine neuen Credits sind bereit.`,
            downgradeScheduled: (e, a) =>
              a
                ? `Dein Plan wechselt ${b("de", a, f)} zu ${e}.`
                : `Dein Plan wechselt bei der n\xe4chsten Verl\xe4ngerung zu ${e}.`,
            pendingCancelled:
              "Geplante Änderung aufgehoben. Du behältst deinen aktuellen Plan.",
            resumed: "Dein Plan ist wieder aktiv.",
            unchanged: "Du hast diesen Plan bereits.",
            cardDeclined:
              "Deine Karte wurde abgelehnt. Es wurde nichts geändert.",
            pastDue:
              "Deine letzte Zahlung ist fehlgeschlagen. Aktualisiere zuerst deine Zahlungsmethode.",
            updatePayment: "Zahlung aktualisieren",
            failed:
              "Dein Plan konnte nicht geändert werden. Bitte versuch es noch einmal.",
          },
          checkout: {
            processing:
              "Zahlung wird verarbeitet, dein Plan ist gleich freigeschaltet",
            failed:
              "Deine Zahlung ist nicht durchgegangen. Versuch es noch einmal oder nutze eine andere Zahlungsmethode.",
            tryAgain: "Erneut versuchen",
          },
        },
      };
    e.s(["PRICING_COPY", 0, G], 830918);
    let F = "webild-pricing-lang",
      w = { es: "es", fr: "fr", it: "it", de: "de" },
      x = (e) => !!e && Object.hasOwn(G, e),
      z = () =>
        "u" < typeof navigator
          ? "en"
          : ((() => {
              try {
                let e = new URLSearchParams(window.location.search).get("lang");
                if ("auto" === e) return (sessionStorage.removeItem(F), null);
                if (x(e)) return (sessionStorage.setItem(F, e), e);
                let a = sessionStorage.getItem(F);
                return x(a) ? a : null;
              } catch {
                return null;
              }
            })() ??
            ((e) => {
              let [a, r] = (e ?? "").toLowerCase().split("-");
              return "pt" === a
                ? "br" === r
                  ? "pt-BR"
                  : "pt-PT"
                : (w[a] ?? "en");
            })(navigator.language)),
      B = () => () => {},
      U = () => "en";
    e.s(
      [
        "getCheckoutLang",
        0,
        () => {
          let e = z();
          return "en" === e ? void 0 : e;
        },
        "getPricingLang",
        0,
        z,
        "usePricingLang",
        0,
        () => {
          let e,
            t = (0, a.c)(3),
            i = (0, r.useSyncExternalStore)(B, z, U),
            n = G[i];
          return (
            t[0] !== i || t[1] !== n
              ? ((e = { lang: i, copy: n }), (t[0] = i), (t[1] = n), (t[2] = e))
              : (e = t[2]),
            e
          );
        },
      ],
      357197,
    );
  },
]);
