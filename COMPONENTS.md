# Project Components Reference

A concise guide to the components used in the application, their purpose, and the props they accept.

## Core Components

- **GlobalLoader**: A full-screen modal loader that listens to the global Redux state to display a loading indicator and an optional message.
  - **Props**: None (reads from Redux).

- **Loader**: A versatile loading indicator that can be rendered as a full-screen modal or a transparent overlay.
  - **Props**: `visible` (boolean), `message` (string), `transparent` (boolean).

- **OnlineStatusIndicator**: Shows a visual indicator (circle and text) of whether a user is online or offline.
  - **Props**: `isOnline` (boolean), `size` ('small' | 'medium' | 'large'), `showText` (boolean), `userName` (string).

- **OnlineBadge**: A small dot indicator to overlay on profile pictures to show online status.
  - **Props**: `isOnline` (boolean), `position` ('top-right' | 'bottom-right' | 'top-left' | 'bottom-left').

## UI Components

- **ButtonComponent**: A highly customizable button supporting different variants, sizes, icons, and loading states.
  - **Props**: `onPress`, `buttonText`, `variant` ('primary' | 'secondary' | 'success' | 'danger'), `size` ('xs' | 'small' | 'medium' | 'large'), `icon`, `loading`, `disabled`, `fullWidth`, `floating`, `alignSelf`.

- **ButtonsContainer**: A layout component for grouping multiple `ButtonComponent` instances with configurable orientation and gap.
  - **Props**: `buttons` (ButtonConfig[]), `containerStyle`, `gap`, `paddingHorizontal`, `paddingVertical`, `orientation` ('horizontal' | 'vertical'), `floating`.

- **CheckBox**: A standard checkbox component for selection.
  - **Props**: `checked` (boolean), `onPress`, `text`, `textColor`, `checkboxColor`, `size` ('small' | 'medium' | 'large').

- **DateInput**: A styled input field that triggers a date picker when pressed.
  - **Props**: `label`, `value`, `placeholder`, `onPress`, `icon`, `iconColor`.

- **Header**: A multi-functional header section that can display titles, subtitles, back/close navigation, edit buttons, and more.
  - **Props**: `title`, `subtitle`, `isTyping`, `isOnline`, `showBackButton`, `showCloseButton`, `showMessagesButton`, `showEditButton`, `showSearchButton`, `showCallButton`, `showMenuButton`, `showNotificationsButton`, `isEditMode`, `avatar`, `showLogo`, `onBackPress`, `onClosePress`, etc.

- **InputContainer**: A text input field with support for labels, icons, password toggles, and multiline text.
  - **Props**: `label`, `text`, `icon`, `iconColor`, `showPasswordToggle`, `showPassword`, `onTogglePassword`, `showDisabledStyling`, and standard `TextInputProps`.

- **TabButtonComponent**: A horizontal tab bar for switching between different sections or filters.
  - **Props**: `activeTab` (string), `onTabPress`, `tabLabels` (string[]).

- **TextComponent**: A universal text component with predefined sizes, colors, and font weights for consistent typography.
  - **Props**: `size`, `color`, `align`, `underline`, `weight` ('light' | 'normal' | 'semi-bold' | 'bold' | 'extra-bold'), `onPress`.

## Common Components

- **BannerContainer**: Manages banner image display and replacement with upload options.
  - **Props**: `imageUri`, `placeholderUri`, `isEditMode`, `onUploadPress`, `height`, `showUploadButton`, `placeholderText`.

- **CauseCards**: A grid of selectable cards for donation categories.
  - **Props**: `title`, `options` (Array of {label, value, icon, color}), `selectedValue`, `onSelect`.

- **ContactSection**: Displays contact information such as email and phone.
  - **Props**: `title`, `iconColor`.

- **DonationHistoryCard**: Shows historical donation details including item, quantity, and recipient.
  - **Props**: `donation` (Object).

- **HeroSection**: A prominent hero header with icon, title, and subtitle.
  - **Props**: `icon`, `iconColor`, `title`, `titleColor`, `subtitle`, `subtitleColor`.

- **ImageGallery**: Displays a grid of images with full-screen viewing and removal capabilities.
  - **Props**: `title`, `images` (Array), `onImagePress`, `onRemoveImage`, `showRemoveButton`.

- **InfoSection**: A customizable informational card with a colored border and icon.
  - **Props**: `icon`, `iconColor`, `backgroundColor`, `title`, `titleColor`, `textColor`, `text`, `borderLeftColor`.

- **LeaderboardCard**: Displays user rankings and donation impact stats.
  - **Props**: `rank`, `firstName`, `lastName`, `profileImage`, `totalDonated`, `donationCount`, `isHighlighted`, `showRank`.

- **MenuItems**: A list of clickable menu rows for navigation.
  - **Props**: `items` (Array of {icon, label, description, onPress, color}).

- **OngoingDonationCard**: Tracks and displays the progress of a live donation interaction.
  - **Props**: `ongoing`, `userRole`, `onMarkComplete`, `onCancel`, `loading`, `currentUserId`.

- **OptionSelector**: A toggle-like button row for choosing single options.
  - **Props**: `title`, `options` (Array of {label, value}), `selectedValue`, `onSelect`.

- **ProfileContainer**: A flexible image handler for profile pictures.
  - **Props**: `imageUri`, `placeholderUri`, `isEditMode`, `onImageSelected`, `onImageRemove`, `size`, `height`, `showUploadButton`, `type`, `label`.

- **StatsCard**: A metric display card for dashboard stats.
  - **Props**: `icon`, `iconColor`, `imageUrl`, `value`, `label`, `showVerifiedBadge`.

- **StatsCards**: A collection of `StatsCard` components.
  - **Props**: `title`, `cards` (Array).

- **SubscriptionCard**: Displays details for recurring donation subscriptions.
  - **Props**: `id`, `ngoName`, `donationItem`, `donationFrequency`, `amount`, `onUnsubscribe`.

## Donor Components

- **DonorAd**: Displays a donor's post with interaction options for NGOs.
  - **Props**: `donorAd`, `onPress`, `userRole`.

- **DonorDonationHistory**: Screen component summarizing donor impact.
  - **Props**: None (uses hooks).

- **PendingDonorPosts**: Screen component for managing active donor posts.
  - **Props**: None (uses hooks).

## Error & Status Components

- **EmptyState**: Placeholder for screens with no data content.
  - **Props**: `icon`, `iconColor`, `title`, `subtitle`.

- **ErrorContainer**: Red-themed container for error alerts.
  - **Props**: `error` (string).

- **WarningContainer**: Orange-themed container for warning messages.
  - **Props**: `message` (string).

## Field Components

- **DocumentUploadField**: Complex field for managing multiple document uploads.
  - **Props**: `title`, `documents` (Array), `uploadedFiles`, `onFileSelected`, `onFileRemoved`.

## Filter Components

- **FilterBar**: Top search and filter trigger bar.
  - **Props**: `searchTerm`, `onSearchChange`, `searchPlaceholder`, `filterSections`, `onClearFilters`, `filterCount`.

- **FilterModal**: Full-screen selection modal for complex search filters.
  - **Props**: `visible`, `title`, `sections`, `onClose`, `onApply`, `onReset`.

- **SearchBar**: Input field for search functionality with a built-in clear button.
  - **Props**: `value`, `onChangeText`, `placeholder`, `onClear`.

## Form Components

- **FormComponent**: Generates vertical forms based on a field configuration array.
  - **Props**: `title`, `fields` (Array), `formData` (Object), `onFieldChange`, `isEditMode`.

- **ImageFormComponent**: A form section for adding and managing multiple images.
  - **Props**: `title`, `subtitle`, `images` (Array), `onAddImage`, `onRemoveImage`, `onImagePress`, `showRemoveButton`, `loading`.

## Messaging Components

- **ConversationsList**: Lists all active chat sessions.
  - **Props**: `conversations`, `onlineUsers`, `onChatPress`.

- **MessageBubble**: The base UI for a chat message.
  - **Props**: `message`, `onLongPress`, `isSelected`, `onReactionAdd`, `currentUserId`.

- **MessageInput**: The textarea and button group for sending messages/attachments.
  - **Props**: `value`, `onChangeText`, `onSendPress`, `onAttachPress`, `onTyping`.

- **MessageItem**: Wrapped message row with swipe-to-reply gesture support.
  - **Props**: `message`, `onSwipeRight`, `isSelected`, `onReactionAdd`, `onShowReactions`, `onScrollToMessage`, `currentUserId`.

- **Messages**: Recursive message container for the chat history.
  - **Props**: `messages`, `searchQuery`, `showSearchBar`, `onSwipeRight`, `onReactionAdd`, `currentUserId`.

- **ReplyBubble**: Visual bubble specifically for replied-to messages.
  - **Props**: `reply`, `originalMessage`, `originalMessageId`, `onReactionAdd`, `onScrollToMessage`, `currentUserId`.

- **Other Messaging UI**: `EditContext`, `MenuOptions`, `MessageContextMenu`, `MessageDate`, `MessageFooter`, `MessageStatus`, `ReactionBubble`, `ReactionModal`, `ReplyContext`.

## NGO Components

- **ChecklistItemComponent**: Item showing verification requirements.
  - **Props**: `item` (ChecklistItem).

- **NgoAd**: Ad card for NGO donation campaigns with progress metrics.
  - **Props**: `item` (NGODonationAd), `onPress`, `onEditPress`, `showEditButton`.

- **ReviewPointComponent**: Displays informational points for cause reviews.
  - **Props**: `icon`, `title`, `description`, `items`.

- **NGO Dashboard UI**: `PendingNGOAdsList`, `ReceivedDonationHistory`.

## Payment Components

- **BankDetailsCard**: Summary card for NGO bank account information.
  - **Props**: `bankName`, `accountTitle`, `accountNumberOrIBAN`.

- **CardsList**: Manages list of stored user payment cards.
  - **Props**: `cards`, `onSetDefault`, `onDelete`.

- **PaymentMethodSelector**: Radio-button group for selecting payment types.
  - **Props**: `title`, `methods`, `selectedMethod`, `onMethodSelect`.

- **PaymentSummary**: Breakdown of payment details (receipt view).
  - **Props**: `title`, `icon`, `items`.
