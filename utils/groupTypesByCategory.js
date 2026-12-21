export function groupTypesByCategory(types) {
    const groups = [];

    for (const type of types) {
        let group = groups.find((g) => g.categoryId === type.category_id);

        if (!group) {
            group = { categoryId: type.category_id, category: type.category, types: [] };
            groups.push(group);
        }

        group.types.push(type);
    }

    return groups;
}