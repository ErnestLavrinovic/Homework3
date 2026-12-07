import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    screenTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    adCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
    },
    adImage: {
        width: '100%',
        height: 200,
        resizeMode: 'contain',
        backgroundColor: '#fff',
    },
    adContent: {
        padding: 14,
    },
    adTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#25332B',
        marginBottom: 8,
    },
    adAuthor: {
        fontSize: 13,
        color: '#59665E',
        marginTop: 8,
    },
    adPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#344E41',
    },
    galleryImage: {
        height: 240,
        resizeMode: 'contain',
        backgroundColor: '#fff',
    },
    gallery: {
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#fff',
    },
    galleryIndicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
        marginTop: 12,
    },
    galleryDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#CCD2CE',
    },
    galleryDotActive: {
        backgroundColor: '#344E41',
    },
    galleryCounter: {
        textAlign: 'center',
        color: '#66736B',
        fontSize: 12,
        marginTop: 6,
        marginBottom: 16,
    },
    detailsScreen: {
        flex: 1,
        backgroundColor: '#F6F8F5',
    },
    detailsScreenContent: {
        padding: 20,
        paddingBottom: 40,
    },
    detailsContent: {
        paddingTop: 4,
        paddingBottom: 32,
    },
    detailsTitle: {
        fontSize: 26,
        lineHeight: 32,
        fontWeight: '700',
        color: '#25332B',
        marginBottom: 12,
    },
    detailsPrice: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#344E41',
        marginBottom: 16,
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#E4ECE6',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    categoryBadgeText: {
        color: '#344E41',
        fontSize: 13,
        fontWeight: '600',
    },
    detailsDivider: {
        height: 1,
        backgroundColor: '#DDE4DE',
        marginVertical: 24,
    },
    detailsSectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#25332B',
        marginBottom: 10,
    },
    detailsDescription: {
        fontSize: 16,
        lineHeight: 25,
        color: '#59665E',
    },
    filterRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    filterButton: {
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 20,
        backgroundColor: '#E4ECE6',
    },
    filterButtonActive: {
        backgroundColor: '#344E41',
    },
    filterText: {
        color: '#344E41',
        fontWeight: '600',
    },
    filterTextActive: {
        color: '#fff',
    },
    themeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: 20,
    },
    authInput: {
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 16,
        marginBottom: 14,
    },
    authError: {
        color: '#D9534F',
        fontSize: 14,
        marginBottom: 14,
    },
    ownerActions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
    },
    ownerActionButton: {
        flex: 1,
        minWidth: 0,
    },
    ownerActionText: {
        textAlign: 'center',
    },
    authButton: {
        minHeight: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 14,
    },
    authButtonDisabled: {
        opacity: 0.6,
    },
    authButtonText: {
        fontSize: 16,
        fontWeight: '700',
    },
    authLink: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    menuUser: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 4,
    },
    logoutButton: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        marginTop: 16,
    },
    createAdButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    createAdIcon: {
        fontSize: 30,
        lineHeight: 34,
        fontWeight: '400',
    },
    listingFormScreen: {
        flex: 1,
    },
    listingFormContent: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    listingDescriptionInput: {
        minHeight: 120,
        textAlignVertical: 'top',
    },
    photoSection: {
        marginTop: 16,
    },
    photoGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginVertical: 16,
    },
    photoItem: {
        width: 96,
    },
    photoThumbnail: {
        width: 96,
        height: 96,
        borderRadius: 10,
        resizeMode: 'cover',
    },
    photoRemove: {
        alignItems: 'center',
        paddingVertical: 8,
        marginTop: 6,
        borderRadius: 8,
    },
});




