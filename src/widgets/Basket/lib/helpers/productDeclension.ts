const ruPlural = new Intl.PluralRules('ru')

const FORMS: Record<string, string> = {
    one: 'товар',
    few: 'товара',
    many: 'товаров',
    other: 'товара'
}

export const productDeclension = (number: number): string =>
    `${String(number)} ${FORMS[ruPlural.select(number)] ?? FORMS.many}`
